# frozen_string_literal: true

require "axe-rspec"

# Ported from repecwp's spec/features/accessibility_spec.rb (a Rails feature
# spec marked `js: true` there too -- axe-core itself is a JS library that
# needs to execute in a real page, the same underlying "no JS engine" gap
# spec/views/menu_spec.rb hits a different way). `js: true` switches these
# examples to Capybara's `:selenium_headless` driver (spec/support/features.rb).
RSpec.describe "accessibility", type: :feature, js: true do
  context "series listing page" do
    it "complies with wcag" do
      visit "/"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    it "complies with wcag" do
      # repecwp's own spec hardcodes `visit '/series/2'`, relying on fixture
      # data that exists in its own test DB -- there's no such series here,
      # so this creates one (with a paper) instead of guessing an id.
      # `provider_homepage` needs a real value, matching every repecwp
      # fixture/factory -- left blank, series/show.html.erb's unconditional
      # `<a href="...">` renders an empty, axe-flagged link.
      series = Factory[:series, provider_homepage: "https://example.org"]
      Factory[:paper, series: series]

      visit "/series/#{series.id}"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    it "complies with wcag" do
      login_as Factory[:user, role: "admin"].uid
      visit "/series/new"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
