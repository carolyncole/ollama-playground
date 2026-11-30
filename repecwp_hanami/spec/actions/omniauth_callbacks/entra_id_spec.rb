# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::OmniauthCallbacks::EntraId, :db do
  subject(:action) { described_class.new }

  let(:user_repo) { RepecwpHanami::Repos::UserRepo.new }

  # Mirrors what the real OmniAuth middleware puts at `env["omniauth.auth"]`
  # once a provider round trip (or, in tests, OmniAuth's test mode --
  # see spec/support/omniauth.rb) completes.
  def auth_hash_env(unique_name)
    {"omniauth.auth" => OmniAuth::AuthHash.new(provider: "entra_id", extra: {raw_info: {unique_name: unique_name}})}
  end

  it "signs the user in and redirects home when the uid matches an existing user" do
    user_repo.create(provider: "entra_id", uid: "jdoe")

    response = action.call(auth_hash_env("jdoe@princeton.edu"))

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(response.flash.next[:notice]).to eq("Successfully authenticated from your Princeton account.")
  end

  it "stores the provider/uid in the session, same shape Action#current_user reads back" do
    user_repo.create(provider: "entra_id", uid: "jdoe")

    response = action.call(auth_hash_env("jdoe@princeton.edu"))

    expect(response.session[:omniauth]).to eq({"provider" => "entra_id", "uid" => "jdoe"})
  end

  it "does not sign in, but still redirects home, when no user matches" do
    response = action.call(auth_hash_env("nobody@princeton.edu"))

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(response.flash.next[:notice]).to eq("You are not authorized to manage this application")
    expect(response.session[:omniauth]).to be_nil
  end
end
