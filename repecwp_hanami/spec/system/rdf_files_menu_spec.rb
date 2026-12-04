# frozen_string_literal: true

# Ported from the Rails app's spec/features/rdf_files_menu_spec.rb.
# End-to-end coverage for the "RDF Files" menu: a real browser click through
# the menu into each RDF endpoint. "RDF Files" is a submenu toggle button --
# its links aren't visible/clickable until it's opened.
#
# These were `pending` until the lux-design-system/Vue mount actually
# worked -- the "RDF Files" button comes from <lux-menu-bar>
# (app/templates/shared/_rdf_menu.html.erb), a lux-design-system component
# that only renders once app/assets/js/app.js's `app.mount('#app')`
# succeeds. See config/assets.js, app/assets/js/app.js, and config/app.rb's
# `'unsafe-eval'` CSP addition for what it took to get there.
#
# The three examples that follow a link through to actual `.rdf` content are
# still `pending`, but for an unrelated reason now: `have_current_path`
# confirms the click and navigation genuinely work (so the menu/lux part of
# each is proven), but `application/rdf+xml` isn't a content type headless
# Firefox renders as a normal document -- it shows its own XML viewer
# instead, and Capybara's `page.text`/`have_content` can't find an `<html>`
# root to read from that. Verified directly with Rack::Test (bypassing the
# browser) that the response body itself is correct: plain ReDIF text, no
# HTML layout, via {RepecwpHanami::Action#view_options} forwarding
# `response.format` to the view (it wasn't before -- `Hanami::Action::
# Response#render` never does this on its own, so every view silently
# rendered as `:html` regardless of `response.format`).
RSpec.describe "RDF Files menu", type: :system, js: true do
  let!(:archive) do
    RepecwpHanami::Repos::ArchiveRepo.new.create(
      handle: "RePEc:pu",
      name: "Princeton Economics",
      maintainer_email: "econ@princeton.edu",
      description: "The RePEc archive for Princeton's economics department.",
      url: "https://www.princeton.edu/repec/pu"
    )
  end

  let!(:series) do
    RepecwpHanami::Repos::SeriesRepo.new.create(
      name: "Working Papers",
      provider_name: "Princeton University Department of Economics",
      provider_homepage: "https://economics.princeton.edu",
      provider_institution: "Princeton University",
      maintainer_name: "Econ IT",
      maintainer_email: "econ-it@princeton.edu",
      series_type: "ReDIF-Paper",
      handle: "wp",
      sectionurlid: "wp",
      base_url: "https://www.princeton.edu/repec/wp/",
      pri_handle: "pu"
    )
  end

  it "is available to a guest, with no sign in required" do
    visit "/"

    expect(page).to have_button("RDF Files")
    expect(page).not_to have_link("Archive Description")
    expect(page).not_to have_link("Series Listings")

    click_button "RDF Files"

    expect(page).to have_link("Archive Description", href: "/priarch.rdf")
    expect(page).to have_link("Series Listings", href: "/priseri.rdf")
  end

  it "navigates to the Archive Description RDF file",
     pending: "headless Firefox renders application/rdf+xml with its own XML viewer, not as a normal document Capybara can read text from" do
    visit "/"
    click_button "RDF Files"
    click_link "Archive Description"

    expect(page).to have_current_path("/priarch.rdf")
    expect(page).to have_content("Template-type: ReDIF-Archive 1.0")
    expect(page).to have_content("Handle: RePEc:pu")
    expect(page).to have_content("Name: Princeton Economics")
  end

  it "navigates to the Series Listings RDF file",
     pending: "headless Firefox renders application/rdf+xml with its own XML viewer, not as a normal document Capybara can read text from" do
    visit "/"
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Template-type: ReDIF-Series 1.0")
    expect(page).to have_content("Name: Working Papers")
    expect(page).to have_content("Handle: wp")
  end

  it "is reachable from a non-root page too",
     pending: "headless Firefox renders application/rdf+xml with its own XML viewer, not as a normal document Capybara can read text from" do
    visit "/archives"
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Name: Working Papers")
  end
end
