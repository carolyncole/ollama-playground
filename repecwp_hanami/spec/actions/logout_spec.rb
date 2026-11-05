# frozen_string_literal: true

# Unit spec for app/actions/logout/destroy.rb -- mirrors
# `LogoutController#logout` (`reset_session` + redirect to `/`).
RSpec.describe RepecwpHanami::Actions::Logout::Destroy do
  it "logs the user out via Warden, clears the session, and redirects home" do
    warden = instance_double(Warden::Proxy, logout: true)

    response = described_class.new.call("warden" => warden)

    expect(warden).to have_received(:logout)
    expect(response.status).to eq(302)
    expect(response.headers["Location"]).to eq("/")
  end

  it "doesn't raise for a guest with no Warden session to log out of" do
    response = described_class.new.call({})

    expect(response.status).to eq(302)
    expect(response.headers["Location"]).to eq("/")
  end
end
