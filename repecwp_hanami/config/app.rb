# frozen_string_literal: true

require "hanami"

# The app's top-level namespace, ported from the `repecwp` Rails application.
module RepecwpHanami
  # The Hanami app, ported from the `repecwp` Rails application.
  #
  # Central place for middleware, providers, and other app-wide config.
  class App < Hanami::App
    # No `hanami-assets` pipeline is set up, so `public/` isn't served
    # automatically -- this is the plain `Rack::Static` mount the
    # rails-to-hanami skill's layer-mapping §14 calls for. `urls:` is an
    # explicit allowlist, not a glob: list what's actually been ported.
    config.middleware.use Rack::Static, urls: ["/application.css", "/404.html", "/500.html"], root: "public"
  end
end
