# frozen_string_literal: true

require "hanami"
require "omniauth"
require "omniauth-entra-id"

module RepecwpHanami
  class App < Hanami::App
    # No hanami-assets/esbuild pipeline is set up — this just serves the
    # plain files already in public/ (ported from the Rails app's
    # app/assets/stylesheets/*.scss) directly over HTTP. public/vendor/
    # holds jQuery/tablesorter/Vue/lux-design-system, vendored locally
    # rather than loaded from their CDNs — this sandbox's headless
    # browser blocks cross-origin sub-resource requests (confirmed via a
    # same-origin vs. cross-origin script-tag test), so a live CDN
    # script tag silently never executes under the real JS driver.
    config.middleware.use Rack::Static,
                          urls: ["/application.css", "/404.html", "/500.html", "/vendor"],
                          root: "public"

    # Rails' equivalent is `config.session_store`/`secret_key_base`. Needed
    # for flash messages and the `session[:omniauth]` key the real Rails
    # app itself stores (see app/action.rb#current_user) — this app has no
    # Devise/Warden, just a plain signed session cookie, same as Rails'
    # `ApplicationController#get_current_user!`/`OmniauthCallbacksController`.
    config.actions.sessions = :cookie, {secret: Hanami.app.settings.session_secret}

    # Ported from Rails' `config/routes.rb` (`get 'auth/entra_id/callback',
    # to: 'omniauth_callbacks#entra_id'`) and whatever OmniAuth initializer
    # registered the `entra_id` provider. The real client id/secret/tenant
    # id are never dialed in this app (no real login flow is wired up or
    # tested) — see config/settings.rb.
    config.middleware.use OmniAuth::Builder do
      provider :entra_id,
               client_id: Hanami.app.settings.entra_client_id,
               client_secret: Hanami.app.settings.entra_client_secret,
               tenant_id: Hanami.app.settings.entra_tenant_id
    end

    # Rails' config/initializers/content_security_policy.rb sets a real
    # policy (including `policy.script_src :self, :unsafe_eval`, needed
    # for Vue's runtime template compiler -- see app/templates/layouts/
    # app.html.erb) but also sets
    # `content_security_policy_report_only = true`, so in the real app
    # none of it is ever actually enforced. Hanami's CSP has no
    # report-only mode, so the equivalent here is disabling it outright:
    # Hanami's own default (`script-src 'self'`, no `'unsafe-inline'`)
    # otherwise blocks the inline `<script>` in that same layout, and
    # still wouldn't be enough for Vue's compiler even with it
    # (confirmed directly in a real browser: "EvalError: call to
    # Function() blocked by CSP" before this was disabled).
    config.actions.content_security_policy = nil
  end
end
