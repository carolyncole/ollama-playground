# frozen_string_literal: true

require "hanami"

module RepecwpHanami
  class App < Hanami::App
    config.actions.sessions = :cookie, {
      key: "repecwp_hanami.session",
      secret: settings.session_secret,
      expire_after: 60 * 60 * 24 * 365
    }

    # The layout loads Vue and lux-design-system from unpkg.com (ported as-is from the
    # Rails app's layout), so the default `script_src 'self'` needs to allow it too.
    # `unsafe-eval` is needed because the Vue build in use (`vue.global.prod.js`, the
    # runtime+compiler bundle) compiles templates with `new Function` at runtime. The
    # Rails app enforces no CSP at all, so this still isn't stricter than the original.
    config.actions.content_security_policy[:script_src] = "'self' 'unsafe-eval' https://unpkg.com"
  end
end
