# frozen_string_literal: true

module RepecwpHanami
  class Settings < Hanami::Settings
    # Used to sign the session cookie (flash messages, the `omniauth` session
    # key). Rails' equivalent is `secret_key_base`. Fine as a committed
    # dev default for this app; override via the `SESSION_SECRET` env var
    # for any real deployment.
    setting :session_secret,
            default: "repecwp_hanami_dev_session_secret_at_least_64_bytes_long_1234567890ab",
            constructor: Types::String

    # OmniAuth/Entra ID (Microsoft Azure AD) settings, ported from Rails'
    # `config/initializers/omniauth.rb`-equivalent provider setup. Never
    # actually dialed in tests — OmniAuth's test mode (see
    # spec/support/omniauth.rb) short-circuits the real OAuth2 handshake
    # these would otherwise drive.
    setting :entra_client_id, default: "dev-entra-client-id", constructor: Types::String
    setting :entra_client_secret, default: "dev-entra-client-secret", constructor: Types::String
    setting :entra_tenant_id, default: "dev-entra-tenant-id", constructor: Types::String
  end
end
