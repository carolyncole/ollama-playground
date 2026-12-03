# frozen_string_literal: true

require "capybara/rspec"

Capybara.app = Hanami.app

# Headless Firefox for `:js` examples, same driver as the Rails app's
# `driven_by :selenium_headless` default.
Capybara.javascript_driver = :selenium_headless
