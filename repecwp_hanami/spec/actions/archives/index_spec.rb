# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::Index, :db do
  subject(:action) { described_class.new }

  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }
  let(:admin) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "admin", role: "admin") }

  it "exposes every archive to a guest" do
    archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

    response = action.call({})

    expect(response.status).to eq(200)
    expect(response.body.join).to include("Princeton Economics")
  end

  it "does not show the add-archive link to a guest" do
    response = action.call({})

    expect(response.body.join).not_to include("Add New Archive")
  end

  it "shows the add-archive link to a signed-in user" do
    response = action.call(signed_in_env(admin))

    expect(response.body.join).to include("Add New Archive")
  end

  describe "the ReDIF format (GET /priarch.rdf)" do
    it "renders the ReDIF template instead of HTML, with no layout" do
      archive_repo.create(
        name: "Princeton Economics", handle: "RePEc:pu", maintainer_email: "econ@princeton.edu",
        description: "The RePEc archive.", url: "https://example.org"
      )

      response = action.call("PATH_INFO" => "/priarch.rdf")

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("text/plain; charset=utf-8")
      body = response.body.join
      expect(body).to include("Template-type: ReDIF-Archive 1.0")
      expect(body).to include("Handle: RePEc:pu")
      expect(body).not_to include("<html")
    end
  end

  describe "the JSON format (Accept: application/json)" do
    it "serializes every archive straight from its struct, with no HTML/layout involved" do
      archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

      response = action.call("HTTP_ACCEPT" => "application/json")

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("application/json; charset=utf-8")
      body = JSON.parse(response.body.join)
      expect(body).to be_an(Array)
      expect(body.first).to include("name" => "Princeton Economics", "handle" => "RePEc:pu")
    end
  end
end
