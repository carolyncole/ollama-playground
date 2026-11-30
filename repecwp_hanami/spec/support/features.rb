# frozen_string_literal: true

require "capybara/rspec"
require "selenium-webdriver"

Capybara.app = Hanami.app

# `:selenium_headless` is a driver Capybara registers itself (headless
# Firefox) -- matching the headless-Firefox setup this project's own
# Rails app (rails_bookshelf) already uses for its own system specs. Any
# example tagged `js: true` switches to this driver automatically (see
# `capybara/rspec`'s own `example.metadata[:js]` hook); everything else
# stays on the default, zero-setup `rack_test` driver.
Capybara.javascript_driver = :selenium_headless
