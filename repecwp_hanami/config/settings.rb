# frozen_string_literal: true

module RepecwpHanami
  # App-wide settings, loaded from the environment / `.env` files.
  #
  # @see https://hanakai.org/learn/hanami/app/settings
  class Settings < Hanami::Settings
    # Rails' equivalent is `secret_key_base`. `Rack::Session::Cookie`'s
    # encryptor enforces a hard minimum length (64 bytes) at boot. This
    # committed default is fine for a toy/dev app, same spirit as the
    # committed dev `DATABASE_URL` -- override via `SESSION_SECRET` for
    # anything that leaves a laptop.
    setting :session_secret, default: "5e93712b4584dcbea2d92b5e46d9be00a1008b696034ce5239e363781bed700a9043fdd619877603",
                              constructor: Types::String

    # Ported from the Rails app's `config/initializers/omniauth.rb`
    # (`ENV['ENTRA_CLIENT_ID']`/`ENV['ENTRA_CLIENT_SECRET']`/`ENV['ENTRA_TENANT_ID']`).
    # Blank defaults are fine: nothing in this app's test suite drives a real
    # Entra ID login (every spec logs in via the `login_as` Warden test
    # helper instead), so these only matter for an actual deployment.
    setting :entra_client_id, default: "", constructor: Types::String
    setting :entra_client_secret, default: "", constructor: Types::String
    setting :entra_tenant_id, default: "", constructor: Types::String
  end
end
