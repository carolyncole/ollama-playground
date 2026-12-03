# frozen_string_literal: true

require "hanami"

# The app's top-level namespace, ported from the `repecwp` Rails application.
module RepecwpHanami
  # The Hanami app, ported from the `repecwp` Rails application.
  #
  # Central place for middleware, providers, and other app-wide config.
  class App < Hanami::App
  end
end
