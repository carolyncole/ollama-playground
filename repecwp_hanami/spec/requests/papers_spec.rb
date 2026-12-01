# frozen_string_literal: true

RSpec.describe "Papers", type: :request, db: true do
  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  let(:series) { series_repo.create(name: "Working Papers", sectionurlid: "wp") }
  let(:paper) { paper_repo.create(series_id: series.id, title: "A Working Paper") }

  describe "GET /papers" do
    it "redirects a guest to the homepage" do
      get "/papers"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/papers"

      expect(last_response.status).to eq(200)
    end
  end

  describe "GET /papers/:id" do
    it "is public" do
      get "/papers/#{paper.id}"

      expect(last_response.status).to eq(200)
      expect(last_response.body).to include("A Working Paper")
    end
  end

  describe "GET /papers/new" do
    it "redirects a guest to the homepage" do
      get "/papers/new"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/papers/new"

      expect(last_response.status).to eq(200)
    end
  end

  describe "POST /papers" do
    it "redirects a guest to the homepage without creating a paper" do
      expect {
        post "/papers", paper: {title: "New Paper"}
      }.not_to change(paper_repo, :count)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "creates the paper and redirects to it, for any signed-in user" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      expect {
        post "/papers", paper: {title: "New Paper", series_id: series.id}
      }.to change(paper_repo, :count).by(1)

      created = paper_repo.last
      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/papers/#{created.id}")
      follow_redirect!
      expect(last_response.body).to include("Paper was successfully created")
    end
  end

  describe "GET /papers/:id/edit" do
    it "redirects a guest to the homepage" do
      get "/papers/#{paper.id}/edit"

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/")
    end

    it "is reachable by any signed-in user (the form itself is admin-gated)" do
      sign_in_as(FactoryBot.create(:valid_princeton_patron))

      get "/papers/#{paper.id}/edit"

      expect(last_response.status).to eq(200)
    end
  end

  describe "PATCH /papers/:id" do
    it "updates the paper and redirects to it" do
      sign_in_as(FactoryBot.create(:princeton_admin))

      patch "/papers/#{paper.id}", paper: {title: "Renamed Paper"}

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/papers/#{paper.id}")
      expect(paper_repo.get(paper.id).title).to eq("Renamed Paper")
    end
  end

  describe "DELETE /papers/:id" do
    it "deletes the paper and redirects to the index" do
      sign_in_as(FactoryBot.create(:princeton_admin))
      id = paper.id

      expect {
        delete "/papers/#{id}"
      }.to change(paper_repo, :count).by(-1)

      expect(last_response.status).to eq(302)
      expect(last_response.location).to eq("/papers")
    end
  end
end
