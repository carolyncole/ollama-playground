# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Series::Index, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:admin) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "admin", role: "admin") }

  it "exposes every series, with its paper count, to a guest" do
    series = series_repo.create(name: "Working Papers", provider_institution: "Princeton University")
    RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "A Paper")

    response = action.call({})

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("Working Papers").and include("Princeton University")
  end

  it "does not show the add-series link to a guest" do
    response = action.call({})

    expect(response.body.join).not_to include("Add New Series")
  end

  it "shows the add-series link to a signed-in admin" do
    response = action.call(signed_in_env(admin))

    expect(response.body.join).to include("Add New Series")
  end

  describe "the ReDIF format (GET /priseri.rdf)" do
    it "renders the ReDIF template instead of HTML, with no layout" do
      series_repo.create(name: "Working Papers", handle: "wp", series_type: "ReDIF-Paper")

      response = action.call("PATH_INFO" => "/priseri.rdf")

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("text/plain; charset=utf-8")
      body = response.body.join
      expect(body).to include("Template-type: ReDIF-Series 1.0")
      expect(body).to include("Handle: wp")
      expect(body).not_to include("<html")
    end
  end

  describe "the JSON format (Accept: application/json)" do
    it "serializes every series straight from its struct, including its combined papers" do
      series = series_repo.create(name: "Working Papers", handle: "wp")
      RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "A Paper")

      response = action.call("HTTP_ACCEPT" => "application/json")

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("application/json; charset=utf-8")
      body = JSON.parse(response.body.join)
      expect(body).to be_an(Array)
      expect(body.first).to include("name" => "Working Papers", "handle" => "wp")
      expect(body.first["papers"].first).to include("title" => "A Paper")
    end
  end
end
