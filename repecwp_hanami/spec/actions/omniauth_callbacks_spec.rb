# frozen_string_literal: true

require "omniauth"

# Unit spec for app/actions/omniauth_callbacks/entra_id.rb. By the time this
# action runs for real, the OmniAuth::Builder middleware (config/app.rb) has
# already done the OAuth2 exchange and set `env["omniauth.auth"]"` -- here
# that's faked directly, the same way `request.env["warden"]` is faked for
# the other action specs (see spec/support/actions.rb).
RSpec.describe RepecwpHanami::Actions::OmniauthCallbacks::EntraId, :db do
  def auth_hash(unique_name)
    OmniAuth::AuthHash.new(provider: "entra_id", uid: unique_name, extra: {raw_info: {unique_name: unique_name}})
  end

  it "logs in a matching user and redirects home" do
    user = Factory[:user, provider: "entra_id", uid: "jdoe"]
    warden = instance_double(Warden::Proxy, set_user: true)

    response = described_class.new.call("omniauth.auth" => auth_hash("jdoe@princeton.edu"), "warden" => warden)

    expect(warden).to have_received(:set_user).with(user.uid)
    expect(response.status).to eq(302)
    expect(response.headers["Location"]).to eq("/")
    expect(response.flash.next[:notice]).to eq("Successfully authenticated from your Princeton account.")
  end

  it "redirects home with a rejection notice for an unrecognized uid" do
    response = described_class.new.call("omniauth.auth" => auth_hash("nobody@princeton.edu"))

    expect(response.status).to eq(302)
    expect(response.headers["Location"]).to eq("/")
    expect(response.flash.next[:notice]).to eq("You are not authorized to manage this application")
  end
end
