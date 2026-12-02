# frozen_string_literal: true

require "hanami"
require "hanami/action/csrf_protection"
require "omniauth"
require "omniauth-entra-id"

module RepecwpHanami
  class App < Hanami::App
    config.actions.sessions = :cookie, {
      key: "repecwp_hanami.session",
      secret: settings.session_secret,
      expire_after: 60 * 60 * 24 * 365
    }

    # Princeton sign-in, ported from the Rails app's `config/initializers/omniauth.rb`. This
    # middleware intercepts `POST /auth/entra_id` itself (it sits in front of the router, same
    # as in Rails) and redirects to Microsoft's OAuth endpoint; the round trip finishes at
    # `omniauth_callbacks.entra_id` (see config/routes.rb).
    config.middleware.use OmniAuth::Builder do
      provider :entra_id, {
        client_id: ENV["ENTRA_CLIENT_ID"],
        client_secret: ENV["ENTRA_CLIENT_SECRET"],
        tenant_id: ENV["ENTRA_TENANT_ID"]
      }
    end

    # OmniAuth always guards the initiation request with a CSRF check (there's no way to turn
    # it off, only to reconfigure it). `config.actions.csrf_protection` defaults to true
    # whenever sessions are enabled (true here), which already gives every action in this app
    # its own CSRF verification (`Hanami::Action::CSRFProtection`) -- a plain hex token
    # (`session[:_csrf_token]`), compared with a raw `Rack::Utils.secure_compare`. OmniAuth's
    # *default* validation (`OmniAuth::AuthenticityTokenProtection`) instead expects a
    # base64-encoded, masked token (`Rack::Protection::AuthenticityToken`'s own scheme) and
    # rejects Hanami's hex token as malformed no matter what it's compared against -- so this
    # replaces it with the same simple comparison Hanami's own CSRF check uses, against the
    # very same session key, so the one token (rendered into `csrf_meta_tags` by the layout,
    # and read back out by the "Login" link's `[data-method]` handler in app.js) satisfies
    # both.
    OmniAuth.config.request_validation_phase = lambda do |env|
      request = Rack::Request.new(env)
      session = env["rack.session"] || {}
      expected = session[Hanami::Action::CSRFProtection::CSRF_TOKEN]
      submitted = request.params["_csrf_token"] || request.get_header("HTTP_X_CSRF_TOKEN")

      unless expected && submitted && Rack::Utils.secure_compare(expected, submitted)
        raise OmniAuth::AuthenticityError, "Forbidden"
      end
    end

    # By default, OmniAuth re-raises any auth failure (including the CSRF check above)
    # instead of rendering `/auth/failure` whenever `ENV["RACK_ENV"] == "development"`.
    # Capybara's own Puma server (booted for `js: true` feature specs) sets that env var as a
    # side effect and never unsets it, which would otherwise make failures behave
    # differently depending on what ran earlier in the same test process. Always redirect.
    OmniAuth.config.failure_raise_out_environments = []

    # The layout loads Vue and lux-design-system from unpkg.com (ported as-is from the
    # Rails app's layout), so the default `script_src 'self'` needs to allow it too.
    # `unsafe-eval` is needed because the Vue build in use (`vue.global.prod.js`, the
    # runtime+compiler bundle) compiles templates with `new Function` at runtime. The
    # Rails app enforces no CSP at all, so this still isn't stricter than the original.
    config.actions.content_security_policy[:script_src] = "'self' 'unsafe-eval' https://unpkg.com"
  end
end
