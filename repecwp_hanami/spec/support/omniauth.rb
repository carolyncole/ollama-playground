# frozen_string_literal: true

require "omniauth"

# Drives the real `/auth/entra_id/callback` action (the ported
# `OmniauthCallbacksController#entra_id`) through OmniAuth's test mode,
# instead of forging a session cookie by hand. `OmniAuth.config.test_mode`
# makes any `/auth/:provider/callback` request short-circuit the real OAuth2
# strategy and use `OmniAuth.config.mock_auth[:provider]` as
# `env["omniauth.auth"]` — the real entra_id client id/secret/tenant id
# (config/settings.rb) are never actually dialed.
OmniAuth.config.test_mode = true
OmniAuth.config.logger = Logger.new(File::NULL)

module SignInHelper
  # Ported Rails spec call sites use `sign_in(user)` (mirroring Devise's
  # test helper of the same name) — this is a from-scratch equivalent for
  # this app's own session-based auth, not a real Devise/Warden helper.
  #
  # @param user [RepecwpHanami::Structs::User]
  # @return [void]
  def sign_in(user)
    OmniAuth.config.mock_auth[:entra_id] = OmniAuth::AuthHash.new(
      provider: "entra_id",
      extra: {raw_info: {unique_name: "#{user.uid}@princeton.edu"}}
    )
    visit "/auth/entra_id/callback"
  end
end

RSpec.configure do |config|
  config.include SignInHelper, type: :feature

  # For the one spec that needs OmniAuth's *real* (non-test-mode) request
  # phase -- building an actual provider-redirect URL -- rather than the
  # test-mode short-circuit every other spec in this file relies on.
  config.around(:each, :no_omniauth_test_mode) do |example|
    OmniAuth.config.test_mode = false
    example.run
  ensure
    OmniAuth.config.test_mode = true
  end
end
