# frozen_string_literal: true

require "hanami"
require "warden"
require "omniauth"
require "omniauth-entra-id"

# A Hanami port of the `repecwp` Rails app (see `../repecwp`) -- relations/
# repos/structs/migrations for the `archives`, `papers`, `series`, and
# `users` tables, views/templates for the `archives`/`series`/`papers`
# resources, and now actions + routes wiring all of it up to real HTTP
# endpoints (see `app/actions/`, `config/routes.rb`).
module RepecwpHanami
  # The app's Hanami::App subclass — see `config/app.rb`.
  class App < Hanami::App
    # No hanami-assets here (--skip-assets), so public/ isn't served
    # automatically — see layer-mapping.md §14. `urls:` is an explicit
    # allowlist, not a glob: list each file actually ported, not the whole
    # directory.
    config.middleware.use Rack::Static, urls: ["/application.css"], root: "public"

    # Sessions aren't on by default even with a full `hanami new`
    # (layer-mapping.md §15) -- needed for `response.flash` (the ported
    # "Archive/Series/Paper was successfully ..." notices) and for Warden,
    # below, to have a session to store the signed-in uid in.
    config.actions.sessions = :cookie, {secret: Hanami.app.settings.session_secret}

    # Warden + OmniAuth by hand, replacing Devise/omniauth-entra_id's Rails
    # integration (layer-mapping.md §4). Warden itself does no authenticating
    # here -- there's no local login form, only SSO -- it just holds the
    # signed-in uid in the session between requests
    # (`app/actions/omniauth_callbacks/entra_id.rb` calls `.set_user`,
    # `app/action.rb#current_user` calls `.user`, `app/actions/logout/destroy.rb`
    # calls `.logout`).
    config.middleware.use Warden::Manager do |warden_config|
      warden_config.failure_app = ->(_env) { [302, {"Location" => "/"}, []] }
    end

    # In test, short-circuit the real Microsoft OAuth2 round trip -- specs
    # set `OmniAuth.config.mock_auth[:entra_id]` instead (see
    # spec/support/warden.rb). client_id/secret/tenant_id are only read
    # lazily on a real request (OmniAuth::Strategies::EntraId#client), so
    # these dev-default settings never need to be real credentials.
    OmniAuth.config.test_mode = true if Hanami.env == :test
    OmniAuth.config.allowed_request_methods = [:get]

    config.middleware.use OmniAuth::Builder do
      provider :entra_id,
        client_id: Hanami.app.settings.entra_client_id,
        client_secret: Hanami.app.settings.entra_client_secret,
        tenant_id: Hanami.app.settings.entra_tenant_id
    end
  end
end
