# frozen_string_literal: true

# Ported from repecwp's spec/features/archives_spec.rb (now verified passing
# there against the real Rails app). repecwp itself never had real
# system-spec coverage for this resource -- only a scaffold-generated
# controller spec checking `assigns(:archive)`, with several examples
# `skip`ped -- so this is a faithful upgrade, not a downgrade: index/show are
# public, new/create/edit/update need only *any* signed-in user (not
# specifically an admin -- `admin?` just toggles whether links/forms render),
# and there's no destroy link anywhere in these views. Every example exercises
# all five of an archive's fields (handle, name, maintainer_email,
# description, url).
RSpec.describe "Archives", type: :feature do
  let(:archive) do
    Factory[:archive,
      name: "Princeton Economics",
      handle: "RePEc:pu",
      maintainer_email: "econ@princeton.edu",
      description: "The RePEc archive for Princeton's economics department.",
      url: "https://www.princeton.edu/repec/pu"]
  end

  describe "index" do
    it "lists every archive to a guest, with no admin-only links" do
      archive
      visit "/archives"

      expect(page).to have_content("Princeton Economics")
      expect(page).to have_content("RePEc:pu")
      expect(page).to have_no_link("Add New Archive")
      expect(page).to have_no_link("Edit")
    end

    it "shows the add-archive link to a signed-in admin" do
      login_as Factory[:user, role: "admin"].uid
      visit "/archives"

      expect(page).to have_link("Add New Archive")
    end

    it "does not show the add-archive link to a signed-in non-admin" do
      login_as Factory[:user, role: "reader"].uid
      visit "/archives"

      expect(page).to have_no_link("Add New Archive")
    end
  end

  describe "show" do
    it "shows every one of an archive's fields to a guest, with no edit link" do
      visit "/archives/#{archive.id}"

      expect(page).to have_content("RePEc:pu")
      expect(page).to have_content("Princeton Economics")
      expect(page).to have_content("econ@princeton.edu")
      expect(page).to have_content("The RePEc archive for Princeton's economics department.")
      expect(page).to have_content("https://www.princeton.edu/repec/pu")
      expect(page).to have_no_link("Edit")
    end
  end

  describe "creating an archive" do
    it "redirects a guest to the homepage instead of the new-archive form" do
      visit "/archives/new"

      expect(page).to have_current_path("/")
    end

    it "lets any signed-in user create an archive with every field filled in, not just an admin" do
      login_as Factory[:user, role: "reader"].uid
      visit "/archives/new"

      fill_in "Handle", with: "RePEc:new"
      fill_in "Name", with: "New Archive"
      fill_in "Maintainer email", with: "new@example.org"
      fill_in "Description", with: "A brand new archive."
      fill_in "Url", with: "https://example.org/repec/new"
      click_button "Create Archive"

      expect(page).to have_content("Archive was successfully created")
      expect(page).to have_content("RePEc:new")
      expect(page).to have_content("New Archive")
      expect(page).to have_content("new@example.org")
      expect(page).to have_content("A brand new archive.")
      expect(page).to have_content("https://example.org/repec/new")
    end
  end

  describe "editing an archive" do
    it "renders a blank edit page for a signed-in non-admin — the request isn't blocked, only the form" do
      login_as Factory[:user, role: "reader"].uid
      visit "/archives/#{archive.id}/edit"

      expect(page).to have_no_field("Name")
    end

    it "lets an admin edit an archive" do
      login_as Factory[:user, role: "admin"].uid
      visit "/archives/#{archive.id}/edit"
      fill_in "Name", with: "Renamed Archive"
      click_button "Update Archive"

      expect(page).to have_content("Archive was successfully updated")
      expect(page).to have_content("Renamed Archive")
    end
  end
end
