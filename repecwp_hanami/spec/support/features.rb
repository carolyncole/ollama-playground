# frozen_string_literal: true

require "capybara/rspec"

Capybara.app = Hanami.app

# Rack::Test's default driver ignores `data-method="delete"` links (the
# "Destroy" links in app/templates/papers/index.html.erb) -- it has no JS
# engine to intercept the click and resubmit as DELETE. `respect_data_method`
# makes Capybara::RackTest itself do that resubmission (as a `_method`-carrying
# POST, same trick Rack::MethodOverride expects -- see config/app.rb's default
# `config.actions.method_override`), so these links work without a real
# browser. No CSRF token to add here, unlike Rails -- this app has no
# `config.actions.csrf_protection` enabled.
Capybara.register_driver :rack_test do |app|
  Capybara::RackTest::Driver.new(app, respect_data_method: true)
end

# JS-capable driver for `js: true` examples (spec/views/menu_spec.rb,
# spec/system/accessibility_spec.rb) -- the shared menu
# (app/templates/shared/_menu.html.erb) is a `<lux-menu-bar>` Vue custom
# element that only renders client-side, and axe-core itself needs a real
# page to run in. `:selenium_headless` is one of Capybara's own built-in
# driver registrations (capybara/selenium/driver.rb) -- headless Firefox via
# `selenium-webdriver`, matching the Firefox already baked into this
# container's image (see repo root AGENTS.md) rather than reaching for
# Chrome. `selenium-webdriver` 4.6+'s bundled Selenium Manager downloads a
# matching `geckodriver` on first use -- no separate driver binary to
# install.
Capybara.javascript_driver = :selenium_headless
