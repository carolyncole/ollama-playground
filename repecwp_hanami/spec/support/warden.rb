# frozen_string_literal: true

require "warden/test/helpers"

# Gives system specs `login_as(uid)`, replacing Devise's `sign_in` test
# helper -- see the rails-to-hanami skill's §4. Works through any Capybara
# driver, including Selenium, because `Warden::Test::Helpers` injects the
# user at the `Warden::Manager` middleware level for the next request the
# app processes, not by forging a session cookie from outside.
RSpec.configure do |config|
  config.include Warden::Test::Helpers, type: :system
  config.before(:each, type: :system) { Warden.test_mode! }
  config.after(:each, type: :system) { Warden.test_reset! }
end
