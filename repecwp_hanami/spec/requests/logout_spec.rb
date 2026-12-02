# frozen_string_literal: true

# Ported from repecwp/spec/controllers/logout_controller_spec.rb.
RSpec.describe "GET /logout", type: :request, db: true do
  it "clears the session" do
    sign_in_as(FactoryBot.create(:princeton_admin, uid: "someuid"))

    get "/logout"
    expect(last_response.status).to eq(302)
    expect(last_response.location).to eq("/")

    follow_redirect!
    expect(last_response.body).not_to include("Logout someuid")
  end
end
