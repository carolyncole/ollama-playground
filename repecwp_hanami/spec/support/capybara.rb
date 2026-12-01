# frozen_string_literal: true

require "capybara"
require "selenium-webdriver"

# Ported from repecwp/spec/support/capybara.rb: overrides Capybara's default `:selenium`
# driver (which is also `Capybara.javascript_driver` by default) to run headless Firefox,
# so `js: true` feature specs don't need a visible browser.
Capybara.register_driver :selenium do |app|
  options = Selenium::WebDriver::Firefox::Options.new
  options.add_argument("-headless")
  Capybara::Selenium::Driver.new(app, browser: :firefox, options: options)
end
