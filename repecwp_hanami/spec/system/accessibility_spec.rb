# frozen_string_literal: true

require "axe-rspec"

# Ported from repecwp's spec/features/accessibility_spec.rb (a Rails feature
# spec — the closest equivalent to a Hanami system spec). Every example is
# `pending` until the Hanami layer it needs exists; un-pend each one as that
# layer lands (see the rails-to-hanami skill's sequencing-checklist.md).
RSpec.describe "accessibility", type: :feature, js: true do
  context "series listing page" do
    it "complies with wcag" do
      pending "needs config/routes.rb + app/actions/series/index.rb + app/views/series/index.rb"

      visit "/"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    it "complies with wcag" do
      pending "needs config/routes.rb + app/actions/series/show.rb + app/views/series/show.rb"

      visit "/series/2"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    it "complies with wcag" do
      pending "needs Warden/OmniAuth auth (login_as) + app/actions/series/new.rb + app/views/series/new.rb"

      login_as Factory[:user, role: "admin"].uid
      visit "/series/new"

      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
