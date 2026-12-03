# frozen_string_literal: true

# Ported from the Rails app's spec/features/archives_spec.rb. Describes the
# actual, browser-visible behavior: index/show are public, new/create/edit/
# update require *any* signed-in user (not specifically an admin --
# `@current_user&.admin?` only toggles whether links/forms render), and
# there's no destroy link anywhere in these views.
#
# Every example is `pending` -- the Hanami app has the model layer
# (relations/repos/structs) but none of the actions/views/templates or the
# Warden+OmniAuth auth this exercises yet. Un-pend each one as its layer
# gets built.
RSpec.describe "Archives", type: :system do
  let(:archive) do
    RepecwpHanami::Repos::ArchiveRepo.new.create(
      name: "Princeton Economics",
      handle: "RePEc:pu",
      maintainer_email: "econ@princeton.edu",
      description: "The RePEc archive for Princeton's economics department.",
      url: "https://www.princeton.edu/repec/pu"
    )
  end

  def admin
    RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "princeton-admin", role: "admin")
  end

  def patron
    RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "princeton-patron", role: "reader")
  end

  describe "index" do
    it "lists every archive to a guest, with no admin-only links",
       pending: "needs Actions::Archives::Index and its view/template" do
      archive
      visit "/archives"

      expect(page).to have_content("Princeton Economics")
      expect(page).to have_content("RePEc:pu")
      expect(page).not_to have_link("Add New Archive")
      expect(page).not_to have_link("Edit")
    end

    it "shows the add-archive link to a signed-in admin",
       pending: "needs Warden+OmniAuth auth and Actions::Archives::Index" do
      login_as(admin.uid)
      visit "/archives"

      expect(page).to have_link("Add New Archive")
    end

    it "does not show the add-archive link to a signed-in non-admin",
       pending: "needs Warden+OmniAuth auth and Actions::Archives::Index" do
      login_as(patron.uid)
      visit "/archives"

      expect(page).not_to have_link("Add New Archive")
    end
  end

  describe "show" do
    it "shows every one of an archive's fields to a guest, with no edit link",
       pending: "needs Actions::Archives::Show and its view/template" do
      visit "/archives/#{archive.id}"

      expect(page).to have_content("RePEc:pu")
      expect(page).to have_content("Princeton Economics")
      expect(page).to have_content("econ@princeton.edu")
      expect(page).to have_content("The RePEc archive for Princeton's economics department.")
      expect(page).to have_content("https://www.princeton.edu/repec/pu")
      expect(page).not_to have_link("Edit")
    end

    it "shows the edit link to a signed-in admin",
       pending: "needs Warden+OmniAuth auth and Actions::Archives::Show" do
      login_as(admin.uid)
      visit "/archives/#{archive.id}"

      expect(page).to have_content("RePEc:pu")
      expect(page).to have_content("Princeton Economics")
      expect(page).to have_content("econ@princeton.edu")
      expect(page).to have_content("The RePEc archive for Princeton's economics department.")
      expect(page).to have_content("https://www.princeton.edu/repec/pu")
      expect(page).to have_link("Edit")
    end
  end

  describe "creating an archive" do
    it "redirects a guest to the homepage instead of the new-archive form",
       pending: "needs Warden+OmniAuth auth and Actions::Archives::New" do
      visit "/archives/new"

      expect(page).to have_current_path("/")
    end

    it "lets any signed-in user create an archive with every field filled in, not just an admin",
       pending: "needs Warden+OmniAuth auth, Actions::Archives::New/Create, and their views" do
      login_as(patron.uid)
      visit "/archives/new"

      fill_in "Handle", with: "RePEc:new"
      fill_in "Name", with: "New Archive"
      fill_in "Maintainer email", with: "new@example.org"
      fill_in "Description", with: "A brand new archive."
      fill_in "Url", with: "https://example.org/repec/new"
      click_button "Create Archive"

      expect(page).to have_content("Archive was successfully created")
      expect(page).to have_content("Handle RePEc:new")
      expect(page).to have_content("Name New Archive")
      expect(page).to have_content("Maintainer Email new@example.org")
      expect(page).to have_content("Description A brand new archive.")
      expect(page).to have_content("URL https://example.org/repec/new")
    end
  end

  describe "editing an archive" do
    it "renders a blank edit page for a signed-in non-admin -- the request isn't blocked, only the form",
       pending: "needs Warden+OmniAuth auth and Actions::Archives::Edit" do
      login_as(patron.uid)
      visit "/archives/#{archive.id}/edit"
      expect(page).to have_content("Editing Archive")
      expect(page).not_to have_field("Name")
      expect(page).not_to have_button("Update Archive")
    end

    it "lets an admin edit an archive",
       pending: "needs Warden+OmniAuth auth, Actions::Archives::Edit/Update, and their views" do
      login_as(admin.uid)
      visit "/archives/#{archive.id}/edit"
      expect(page).to have_content("Editing Archive")
      fill_in "Name", with: "Renamed Archive"
      click_button "Update Archive"

      expect(page).to have_content("Archive was successfully updated")
      expect(page).to have_content("Name Renamed Archive")
    end
  end
end
