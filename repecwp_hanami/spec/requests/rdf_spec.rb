# frozen_string_literal: true

RSpec.describe "Legacy RDF endpoints", type: :request, db: true do
  describe "GET /priarch.rdf" do
    it "renders every archive in ReDIF-Archive format, as plain text" do
      RepecwpHanami::Repos::ArchiveRepo.new.create(
        handle: "RePEc:pu",
        name: "Princeton Economics",
        maintainer_email: "econ@princeton.edu",
        description: "The RePEc archive for Princeton's economics department.",
        url: "https://www.princeton.edu/repec/pu"
      )

      get "/priarch.rdf"

      expect(last_response.status).to eq(200)
      expect(last_response.content_type).to start_with("text/plain")
      expect(last_response.body).to include("Template-type: ReDIF-Archive 1.0")
      expect(last_response.body).to include("Handle: RePEc:pu")
      expect(last_response.body).to include("Name: Princeton Economics")
    end
  end

  describe "GET /priseri.rdf" do
    it "renders every series in ReDIF-Series format, as plain text" do
      RepecwpHanami::Repos::SeriesRepo.new.create(name: "Working Papers", handle: "wp")

      get "/priseri.rdf"

      expect(last_response.status).to eq(200)
      expect(last_response.content_type).to start_with("text/plain")
      expect(last_response.body).to include("Template-type: ReDIF-Series 1.0")
      expect(last_response.body).to include("Name: Working Papers")
      expect(last_response.body).to include("Handle: wp")
    end
  end
end
