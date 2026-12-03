# frozen_string_literal: true

require "axe-rspec"

# Ported from the Rails app's spec/features/accessibility_spec.rb. Runs an
# axe-core WCAG audit against three pages: the series listing, a series'
# paper list, and the new-series form.
#
# Every example is `pending` -- the Hanami app has none of the relevant
# actions/views/templates or the Warden+OmniAuth auth this exercises yet, so
# there's no real page to audit. Un-pend each one as its layer gets built.
RSpec.describe "accessibility", type: :system, js: true do
  def admin
    RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "princeton-admin", role: "admin")
  end

  context "series listing page" do
    before do
      visit "/"
    end

    it "complies with wcag", pending: "needs Actions::Series::Index and its view/template" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    before do
      visit "/series/2"
    end

    it "complies with wcag", pending: "needs Actions::Series::Show and its view/template" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    before do
      login_as(admin.uid)
      visit "/series/new"
    end

    it "complies with wcag",
       pending: "needs Warden+OmniAuth auth, Actions::Series::New, and its view/template" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
