# frozen_string_literal: true

require "hanami"
require "warden"
require "omniauth"
require "omniauth-entra-id"

# The app's top-level namespace, ported from the `repecwp` Rails application.
module RepecwpHanami
  # The Hanami app, ported from the `repecwp` Rails application.
  #
  # Central place for middleware, providers, and other app-wide config.
  class App < Hanami::App
    # Rails' `notice`-after-redirect pattern needs `response.flash`/
    # `request.flash`, which raise `Hanami::Action::MissingSessionError`
    # until sessions are turned on explicitly -- see layer-mapping §15.
    config.actions.sessions = :cookie, {secret: Hanami.app.settings.session_secret}

    # Warden, not the Rails app's own plain `session[:omniauth]` + a
    # `before_action`, is the auth backend here -- a deliberate deviation
    # (see the rails-to-hanami skill's §4): it's what gives `login_as` in
    # system specs (`Warden::Test::Helpers`, wired in spec/support/warden.rb),
    # which works through any Capybara driver including Selenium. We never
    # call `warden.authenticate!`, only `set_user`/`user`/`logout` directly
    # (see RepecwpHanami::Action), so no strategies/failure_app are needed.
    config.middleware.use Warden::Manager

    # Ported from the Rails app's `config/initializers/omniauth.rb`. Nothing
    # in this app's test suite drives a real login through this middleware
    # (system specs use `login_as` instead), so it only matters for an
    # actual deployment.
    config.middleware.use OmniAuth::Builder do
      provider :entra_id,
               client_id: Hanami.app.settings.entra_client_id,
               client_secret: Hanami.app.settings.entra_client_secret,
               tenant_id: Hanami.app.settings.entra_tenant_id
    end

    # The Rails app's own omniauth.rb also sets:
    #   OmniAuth.config.request_validation_phase =
    #     OmniAuth::AuthenticityTokenProtection.new(key: :_csrf_token)
    # -- pointing OmniAuth 2.x's CSRF check (mitigating CVE-2015-9284, a GET-
    # based attack) at Rails' own CSRF session key, so the two systems share
    # one token. That doesn't carry over: `OmniAuth::AuthenticityTokenProtection`
    # is `Rack::Protection::AuthenticityToken` underneath, which expects the
    # session-stored token to be base64 and masks/compares it with per-request
    # XOR'd tokens; Hanami's CSRF token (Hanami::Action::CSRFProtection,
    # also keyed `:_csrf_token`) is a plain `SecureRandom.hex(32)` string with
    # no masking. Pointing the check at that key anyway doesn't fail closed in
    # some edge case -- `valid_token?` can never succeed, for any value
    # submitted, because the decoded byte lengths involved never match what
    # `Rack::Protection::AuthenticityToken` expects (confirmed with a
    # throwaway Rack::Test request: every submission is rejected with
    # "Attack prevented by OmniAuth::AuthenticityTokenProtection").
    #
    # Disabling it (a hook set to `false` is skipped, per
    # OmniAuth::Strategy#run_hook) doesn't reopen CVE-2015-9284: that CVE was
    # about `/auth/:provider` accepting a bare, CSRF-able GET, and the actual
    # mitigation for it is `allowed_request_methods` defaulting to
    # `[:post]` -- still in effect here, and why the "Login" link
    # (app/templates/shared/_rdf_menu.html.erb) is submitted as a real POST
    # by app.js's click handler rather than being a plain `<a href>` GET.
    OmniAuth.config.request_validation_phase = false

    # Chrome enforces `form-action` across a form submission's entire
    # redirect chain, not just its initial target (a stricter, deliberate
    # CSP3-compliance choice Firefox doesn't make -- confirmed by reproducing
    # the login flow in headless Firefox via Selenium, redirect to Microsoft
    # included, with zero CSP violations there). Our POST to `/auth/entra_id`
    # is same-origin and passes `form-action 'self'` on its own, but
    # `OmniAuth::Strategies::OAuth2#request_phase` immediately 302s that POST
    # to `https://login.microsoftonline.com/<tenant>/oauth2/v2.0/authorize`
    # (omniauth-entra-id's `BASE_URL`) -- an external origin, which is what
    # Chrome actually blocks: "Sending form data to
    # 'http://.../auth/entra_id' violates ... form-action 'self'".
    #
    # The fix is to allowlist that specific external origin, not relax
    # `form-action` generally -- this is still the only non-`'self'`
    # destination a form on this app can ever legitimately end up at.
    config.actions.content_security_policy[:form_action] += " https://login.microsoftonline.com"

    # `app.css`/`app.js` (lux-design-system/Vue, this app's own stylesheet,
    # and the rails-ujs-style click handler) are now compiled and served by
    # `hanami-assets` -- see config/assets.js, app/assets/js/app.js, and the
    # layout's `stylesheet_tag`/`javascript_tag` calls. This `Rack::Static`
    # mount is only for the two static error pages that fall outside that
    # pipeline, per the rails-to-hanami skill's layer-mapping §14.
    config.middleware.use Rack::Static,
                          urls: ["/404.html", "/500.html"],
                          root: "public"

    # lux-design-system/Vue (app/assets/js/app.js) mounts onto the layout's
    # #app div with no render/template of its own, so Vue compiles that
    # div's existing server-rendered markup as an in-DOM template at
    # runtime. That compiler turns the compiled template into a callable
    # function via `new Function(...)`, which Hanami's default CSP
    # (`script_src 'self'`) blocks. Same fix, same reason, as the reference
    # app (pulibrary/orcid_princeton_hanami's config/app.rb): "need to allow
    # eval for LUX to do it's magic".
    config.actions.content_security_policy[:script_src] += " 'unsafe-eval'"

    # `Actions::Series::Index`/`Actions::Archives::Index` set `response.format
    # = :rdf` for the legacy `/priseri.rdf`/`/priarch.rdf` routes (ported from
    # the Rails app's `format: true` routes), matching an `index.rdf.erb`
    # template pair. Hanami doesn't know `:rdf` out of the box -- ported
    # from the Rails app's own `config/initializers/mime_types.rb`:
    # `Mime::Type.register "text/plain", :rdf`. Despite the name, RePEc's
    # "RDF" format (ReDIF) is a plain key-value text format, not XML --
    # `"application/rdf+xml"` was tried here first, as the more obvious
    # reading of ".rdf", but that's wrong: a real browser treats any
    # `+xml` media type as XML requiring well-formedness, and fails outright
    # (a `parsererror` document, no `<html>`/`<body>` at all) on this
    # actually-plain-text content the moment a system spec follows a link to
    # it instead of just asserting on response headers.
    config.actions.formats.register(:rdf, "text/plain")
  end
end
