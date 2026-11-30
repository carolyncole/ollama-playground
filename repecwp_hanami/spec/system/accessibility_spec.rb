# frozen_string_literal: true

require "axe-rspec"

# Ported from repecwp's spec/features/accessibility_spec.rb: WCAG
# accessibility coverage via axe-core, driven through `be_axe_clean`
# (provided by the `axe-core-rspec` gem -- a maintained successor to the
# Rails app's own `axe-rspec` gem, same `require "axe-rspec"` path and
# matcher API).
#
# `js: true` runs this against the real `:selenium_headless` driver (see
# spec/support/features.rb) -- axe-core needs a real browser to execute
# its JS-based audit. The original spec's `visit '/series/2'` assumed
# Rails seed data with a series at id 2; this suite has none, so a real
# series is created first and its actual path visited instead.
RSpec.describe "accessibility", type: :feature, js: true, db: true do
  context "series listing page" do
    it "complies with wcag" do
      visit "/"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    it "complies with wcag" do
      series = RepecwpHanami::Repos::SeriesRepo.new.create(name: "Working Papers")
      RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "A Working Paper")

      visit "/series/#{series.id}"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    it "complies with wcag" do
      sign_in RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "admin", role: "admin")
      visit "/series/new"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
