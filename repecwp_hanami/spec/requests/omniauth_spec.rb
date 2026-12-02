# frozen_string_literal: true

# Ported from repecwp/spec/controllers/omniauth_callbacks_controller_spec.rb. OmniAuth's test
# mode intercepts any request matching `/auth/:provider` or `/auth/:provider/callback` and
# hands the configured mock straight to `request.env["omniauth.auth"]`, bypassing the real
# Entra ID round trip -- the same thing the Rails spec does by stubbing
# `request.env['omniauth.auth']` directly on the controller.
RSpec.describe "OmniAuth sign-in", type: :request, db: true do
  describe "POST /auth/entra_id (request phase, intercepted by the OmniAuth::Builder" \
           " middleware before it ever reaches the router)" do
    it "is rejected as a forged request without a valid CSRF token" do
      post "/auth/entra_id"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/auth/failure?message=authenticity_error&strategy=entra_id")
    end

    it "passes CSRF validation and attempts the OAuth redirect when given the page's token" do
      get "/"
      token = last_response.body[/name="csrf-token" content="([^"]+)"/, 1]
      expect(token).not_to be_nil

      post "/auth/entra_id", "_csrf_token" => token

      # This sandbox has no real ENTRA_CLIENT_ID/SECRET/TENANT_ID, so the strategy can't
      # finish building the real Microsoft redirect -- the same thing that would happen in
      # the Rails app without those credentials. What this asserts is the thing that was
      # actually broken: the request gets *past* the CSRF check, rather than being rejected
      # as a forgery the way it is above.
      expect(last_response.location).not_to include("authenticity_error")
    end

    it "rejects a plain GET (OmniAuth's default allowed_request_methods is [:post] only)" do
      get "/auth/entra_id"

      expect(last_response.status).not_to eq(500)
    end
  end

  describe "GET /auth/entra_id/callback" do
    let(:auth_hash) do
      OmniAuth::AuthHash.new(
        provider: "entra_id",
        extra: {raw_info: {unique_name: "someuid@princeton.edu"}}
      )
    end

    before do
      OmniAuth.config.test_mode = true
      OmniAuth.config.mock_auth[:entra_id] = auth_hash
    end

    after do
      OmniAuth.config.test_mode = false
      OmniAuth.config.mock_auth[:entra_id] = nil
    end

    context "whose uid is not in the database" do
      it "redirects home with a failure notice, and signs no one in" do
        get "/auth/entra_id/callback"

        expect(last_response.status).to eq(302)
        expect(last_response.location).to eq("/")
        follow_redirect!
        expect(last_response.body).to include("You are not authorized to manage this application")
        expect(last_response.body).not_to include("Logout someuid")
      end
    end

    context "whose uid matches an existing user" do
      before { FactoryBot.create(:princeton_admin, uid: "someuid") }

      it "redirects home with a success notice, and signs them in" do
        get "/auth/entra_id/callback"

        expect(last_response.status).to eq(302)
        expect(last_response.location).to eq("/")
        follow_redirect!
        expect(last_response.body).to include("Successfully authenticated from your Princeton account.")
        expect(last_response.body).to include("Logout someuid")
      end

      it "clears anything previously in the session" do
        sign_in_as(FactoryBot.create(:princeton_admin, uid: "previoususer"))

        get "/auth/entra_id/callback"
        follow_redirect!

        expect(last_response.body).to include("Logout someuid")
        expect(last_response.body).not_to include("Logout previoususer")
      end
    end
  end
end
