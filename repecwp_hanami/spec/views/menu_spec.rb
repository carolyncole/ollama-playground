# frozen_string_literal: true

# Ported from repecwp's spec/views/pul-assets/_menu.html.erb_spec.rb -- the
# shared site-wide nav (RDF links + Login/Logout), rendered from the layout
# on every page rather than from a resource's own view
# (app/templates/shared/_menu.html.erb).
#
# This needs a real JS-capable driver: the menu is a `<lux-menu-bar
# :menu-items="[...]">` Vue custom element (true in the real Rails app too --
# see ../repecwp's near-identical app/views/pul-assets/_menu.html.erb) --
# its "Login"/"Logout <uid>" text and links only exist inside a JSON-ish
# attribute string until Vue renders them client-side into real DOM nodes.
# `js: true` switches this example group to Capybara's `:selenium_headless`
# driver (spec/support/features.rb) instead of the default rack_test, which
# never runs JS.
RSpec.describe "the shared menu", type: :feature, js: true do
  after { OmniAuth.config.mock_auth[:entra_id] = nil }

  it "has a login button for a guest" do
    visit "/"

    expect(page).to have_content("RDF Files")
    expect(page).to have_link("Login")
  end

  it "shows a flash message when OmniAuth rejects an unrecognized user" do
    # No mock_auth set for :entra_id -- OmniAuth's test mode falls back to
    # its generic `:default` mock (`{"provider" => "default", "uid" =>
    # "1234"}`, no `extra.raw_info`), which matches no user.
    visit "/"
    click_link "Login"

    expect(page).to have_content("You are not authorized to manage this application")
  end

  it "shows the signed-in user's uid instead of a login link" do
    user = Factory[:user, role: "admin"]
    login_as user.uid
    visit "/"

    expect(page).to have_content("Logout #{user.uid}")
    expect(page).to have_no_link("Login")
  end

  it "lets a recognized user log in via the UI" do
    user = Factory[:user, role: "admin", provider: "entra_id", uid: "jdoe"]
    OmniAuth.config.mock_auth[:entra_id] = OmniAuth::AuthHash.new(
      provider: "entra_id", extra: {raw_info: {unique_name: "#{user.uid}@princeton.edu"}}
    )

    visit "/"
    click_link "Login"

    expect(page).to have_content("Successfully authenticated from your Princeton account.")
    expect(page).to have_content("Logout #{user.uid}")
  end
end
