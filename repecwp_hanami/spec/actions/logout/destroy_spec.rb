# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Logout::Destroy, :db do
  subject(:action) { described_class.new }

  let(:user) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "jdoe") }

  it "clears the session and redirects home" do
    env = signed_in_env(user)

    response = action.call(env)

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(response.session[:omniauth]).to be_nil
  end
end
