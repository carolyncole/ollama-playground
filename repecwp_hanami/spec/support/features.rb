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
