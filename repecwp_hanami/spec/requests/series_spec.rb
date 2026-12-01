# frozen_string_literal: true

RSpec.describe "Series", type: :request, db: true do
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  let(:series) do
    series_repo.create(
      name: "Working Papers",
      sectionurlid: "wp",
      base_url: "https://www.princeton.edu/repec/wp/"
    )
  end

  describe "GET /series" do
    it "is public" do
      get "/series"

      expect(last_response.status).to eq(200)
    end
  end

  describe "GET /series/:id" do
    it "is public" do
      get "/series/#{series.id}"

      expect(last_response.status).to eq(200)
      expect(last_response.body).to include("Working Papers")
    end
  end

  describe "GET /series/new" do
    it "redirects a guest to the homepage" do
      get "/series/new"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/series/new"

      expect(last_response.status).to eq(200)
    end
  end

  describe "POST /series" do
    it "redirects a guest to the homepage without creating a series" do
      expect {
        post "/series", series: {name: "New Series"}
      }.not_to change(series_repo, :count)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "creates the series and redirects to it, for any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      expect {
        post "/series", series: {name: "New Series", sectionurlid: "ns"}
      }.to change(series_repo, :count).by(1)

      created = series_repo.last
      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/series/#{created.id}")
      follow_redirect!
      expect(last_response.body).to include("Series was successfully created")
    end
  end

  describe "GET /series/:id/edit" do
    it "redirects a guest to the homepage" do
      get "/series/#{series.id}/edit"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user (the form itself is admin-gated)" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/series/#{series.id}/edit"

      expect(last_response.status).to eq(200)
    end
  end

  describe "PATCH /series/:id" do
    it "updates the series and redirects to it" do
      sign_in_as(FactoryBot.create(:princeton_admin))

      patch "/series/#{series.id}", series: {name: "Renamed Series"}

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/series/#{series.id}")
      expect(series_repo.get(series.id).name).to eq("Renamed Series")
    end
  end

  describe "DELETE /series/:id" do
    it "deletes the series and redirects to the index" do
      sign_in_as(FactoryBot.create(:princeton_admin))
      id = series.id

      expect {
        delete "/series/#{id}"
      }.to change(series_repo, :count).by(-1)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/series")
    end
  end
end
