# frozen_string_literal: true

RSpec.describe "Archives", type: :request, db: true do
  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }

  let(:archive) do
    archive_repo.create(
      handle: "RePEc:pu",
      name: "Princeton Economics",
      maintainer_email: "econ@princeton.edu",
      description: "The RePEc archive for Princeton's economics department.",
      url: "https://www.princeton.edu/repec/pu"
    )
  end

  describe "GET /archives" do
    it "is public" do
      get "/archives"

      expect(last_response.status).to eq(200)
    end
  end

  describe "GET /archives/:id" do
    it "is public" do
      get "/archives/#{archive.id}"

      expect(last_response.status).to eq(200)
      expect(last_response.body).to include("Princeton Economics")
    end
  end

  describe "GET /archives/new" do
    it "redirects a guest to the homepage" do
      get "/archives/new"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/archives/new"

      expect(last_response.status).to eq(200)
    end
  end

  describe "POST /archives" do
    it "redirects a guest to the homepage without creating an archive" do
      expect {
        post "/archives", archive: {name: "New Archive"}
      }.not_to change(archive_repo, :count)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "creates the archive and redirects to it, for any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      expect {
        post "/archives", archive: {handle: "RePEc:new", name: "New Archive"}
      }.to change(archive_repo, :count).by(1)

      created = archive_repo.last
      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/archives/#{created.id}")
      follow_redirect!
      expect(last_response.body).to include("Archive was successfully created")
    end
  end

  describe "GET /archives/:id/edit" do
    it "redirects a guest to the homepage" do
      get "/archives/#{archive.id}/edit"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user (the form itself is admin-gated)" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/archives/#{archive.id}/edit"

      expect(last_response.status).to eq(200)
    end
  end

  describe "PATCH /archives/:id" do
    it "updates the archive and redirects to it" do
      sign_in_as(FactoryBot.create(:princeton_admin))

      patch "/archives/#{archive.id}", archive: {name: "Renamed Archive"}

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/archives/#{archive.id}")
      expect(archive_repo.get(archive.id).name).to eq("Renamed Archive")
    end
  end

  describe "DELETE /archives/:id" do
    it "deletes the archive and redirects to the index" do
      sign_in_as(FactoryBot.create(:princeton_admin))
      id = archive.id

      expect {
        delete "/archives/#{id}"
      }.to change(archive_repo, :count).by(-1)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/archives")
    end
  end
end
