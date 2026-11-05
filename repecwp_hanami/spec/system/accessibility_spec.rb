# frozen_string_literal: true

require "axe-rspec"

# Ported from repecwp's spec/features/accessibility_spec.rb (a Rails feature
# spec marked `js: true` there too, for the same reason noted below).
#
# Routes/actions/views/auth all exist and work now (see
# spec/system/{archives,series,papers}_spec.rb) -- the remaining blocker is
# `js: true` itself: Capybara's `javascript_driver` defaults to `:selenium`,
# and this app's Gemfile doesn't pull in `selenium-webdriver` or a browser,
# so running this spec raises `Capybara::DriverNotFoundError` rather than
# failing an assertion. That's also genuinely why it has to stay `js: true`
# at all -- axe-core itself is a JS library that needs to execute in a real
# page (see spec/views/menu_spec.rb's file comment for the same underlying
# "no JS engine" gap, hit a different way there). Un-pend once Selenium (or
# another real/headless browser driver) is added.
RSpec.describe "accessibility", type: :feature, js: true do
  context "series listing page" do
    it "complies with wcag" do
      pending "needs a JS-capable Capybara driver (Selenium) -- see the file comment above"

      visit "/"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    it "complies with wcag" do
      pending "needs a JS-capable Capybara driver (Selenium) -- see the file comment above"

      visit "/series/2"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    it "complies with wcag" do
      pending "needs a JS-capable Capybara driver (Selenium) -- see the file comment above"

      login_as Factory[:user, role: "admin"].uid
      visit "/series/new"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
