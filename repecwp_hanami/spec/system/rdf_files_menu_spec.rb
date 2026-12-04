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
# The three examples that follow a link through to actual `.rdf` content
# were also `pending`, for a second, unrelated reason: `response.format =
# :rdf` was registered here as `"application/rdf+xml"` -- the more obvious
# reading of ".rdf" -- but RePEc's "RDF Files" are actually ReDIF, a
# plain-text key-value format despite the name. A real browser treats any
# `+xml` media type as XML requiring well-formedness, and headless Firefox
# failed outright on this non-XML content the moment a spec followed a real
# link to it (a `parsererror` document, no `<html>`/`<body>` at all -- `have_
# current_path` alone, with no content assertion, wouldn't have caught this).
# Fixed in config/app.rb by registering `:rdf` as `"text/plain"` instead,
# matching the original Rails app's own `config/initializers/mime_types.rb`.
# Getting the view/layout layer right for this format needed its own fix
# too -- {RepecwpHanami::Action#view_options} now forwards `response.format`
# to the view, since `Hanami::Action::Response#render` never does this on
# its own (every view silently rendered as `:html`, full layout included,
# regardless of `response.format`, until that was added).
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

  it "navigates to the Archive Description RDF file" do
    visit "/"
    click_button "RDF Files"
    click_link "Archive Description"

    expect(page).to have_current_path("/priarch.rdf")
    expect(page).to have_content("Template-type: ReDIF-Archive 1.0")
    expect(page).to have_content("Handle: RePEc:pu")
    expect(page).to have_content("Name: Princeton Economics")
  end

  it "navigates to the Series Listings RDF file" do
    visit "/"
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Template-type: ReDIF-Series 1.0")
    expect(page).to have_content("Name: Working Papers")
    expect(page).to have_content("Handle: wp")
  end

  it "is reachable from a non-root page too" do
    visit "/archives"
    click_button "RDF Files"
    click_link "Series Listings"

    expect(page).to have_current_path("/priseri.rdf")
    expect(page).to have_content("Name: Working Papers")
  end
end
