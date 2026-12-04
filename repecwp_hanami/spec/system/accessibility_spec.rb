# frozen_string_literal: true

require "axe-rspec"

# Ported from the Rails app's spec/features/accessibility_spec.rb. Runs an
# axe-core WCAG audit against three pages: the series listing, a series'
# paper list, and the new-series form.
RSpec.describe "accessibility", type: :system, js: true do
  def admin
    RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "princeton-admin", role: "admin")
  end

  context "series listing page" do
    before do
      visit "/"
    end

    it "complies with wcag" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "list of papers" do
    # The original Rails spec hardcoded `/series/2` -- fragile even there,
    # since it depended on fixture load order. Create the series this
    # audits and visit its real id instead.
    let!(:series) do
      RepecwpHanami::Repos::SeriesRepo.new.create(
        name: "Working Papers", sectionurlid: "wp", provider_homepage: "https://example.org"
      )
    end

    before do
      visit "/series/#{series.id}"
    end

    it "complies with wcag" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end

  context "adding a new series" do
    before do
      login_as(admin.uid)
      visit "/series/new"
    end

    it "complies with wcag" do
      expect(page).to be_axe_clean
        .according_to(:wcag2a, :wcag2aa, :wcag21a, :wcag21aa)
    end
  end
end
