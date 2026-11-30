# frozen_string_literal: true

# Ported from repecwp's spec/features/rdf_files_menu_spec.rb: end-to-end
# coverage for the "RDF Files" menu, a real browser click through a submenu
# into each RDF endpoint ("RDF Files" is a toggle button -- its links
# aren't visible/clickable until it's opened).
#
# `js: true` runs this against the real `:selenium_headless` driver (see
# spec/support/features.rb) -- enough for the menu itself (a
# `<lux-menu-bar>` Vue component -- see app/templates/layouts/app.html.erb)
# to actually open and reveal its links, and for the `/priarch.rdf`/
# `/priseri.rdf` ReDIF endpoints (app/templates/{archives,series}/
# index.rdf.erb) to exist for real.
RSpec.describe "RDF Files menu", type: :feature, js: true, db: true do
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
    visit root_path

    expect(page).to have_button("RDF Files")
    expect(page).not_to have_link("Archive Description")
    expect(page).not_to have_link("Series Listings")

    click_button "RDF Files"

    expect(page).to have_link("Archive Description", href: "/priarch.rdf")
    expect(page).to have_link("Series Listings", href: "/priseri.rdf")
  end

  it "navigates to the Archive Description RDF file" do
    visit root_path
    click_button "RDF Files"
    click_link "Archive Description"

    expect(page).to have_current_path("/priarch.rdf")
    expect(page).to have_content("Template-type: ReDIF-Archive 1.0")
    expect(page).to have_content("Handle: RePEc:pu")
    expect(page).to have_content("Name: Princeton Economics")
  end

  it "navigates to the Series Listings RDF file" do
    visit root_path
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Template-type: ReDIF-Series 1.0")
    expect(page).to have_content("Name: Working Papers")
    expect(page).to have_content("Handle: wp")
  end

  it "is reachable from a non-root page too" do
    visit archives_path
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Name: Working Papers")
  end
end
