# frozen_string_literal: true

module RepecwpHanami
  # @see config/app.rb for how these are used.
  class Settings < Hanami::Settings
    # Cookie-session encryption key (layer-mapping.md §15). Rails' equivalent
    # is `secret_key_base`. This dev default is fine for a throwaway
    # container -- override via SESSION_SECRET for anything real.
    setting :session_secret,
      default: "dev-only-session-secret-change-me-0123456789abcdefghijklmnopqrstuvwxyz",
      constructor: Types::String

    # OmniAuth entra_id provider credentials, mirroring Rails'
    # ENTRA_CLIENT_ID/ENTRA_CLIENT_SECRET/ENTRA_TENANT_ID env vars (see
    # ../repecwp's config/initializers/omniauth.rb). Harmless placeholders in
    # dev/test -- the real OAuth2 client is only built lazily, on an actual
    # request to /auth/entra_id (see OmniAuth::Strategies::EntraId#client).
    setting :entra_client_id, default: "dev-entra-client-id", constructor: Types::String
    setting :entra_client_secret, default: "dev-entra-client-secret", constructor: Types::String
    setting :entra_tenant_id, default: "dev-entra-tenant-id", constructor: Types::String
  end
end
