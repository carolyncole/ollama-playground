# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Index, :db do
  subject(:action) { described_class.new }

  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest -- unlike archives/series, index is not public" do
    response = action.call({})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "exposes every paper, with Edit/Destroy links, to any signed-in user -- not admin-gated" do
    paper_repo.create(title: "A Working Paper")

    response = action.call(signed_in_env(patron))

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("A Working Paper").and include("Edit").and include("Destroy")
  end

  describe "the JSON format (Accept: application/json)" do
    it "still requires sign-in, same as HTML" do
      response = action.call("HTTP_ACCEPT" => "application/json")

      expect(response).to be_redirect
      expect(response.headers["Location"]).to eq("/")
    end

    it "serializes every paper straight from its struct, including its combined series" do
      series = RepecwpHanami::Repos::SeriesRepo.new.create(name: "Working Papers")
      paper_repo.create(title: "A Working Paper", series_id: series.id)

      response = action.call(signed_in_env(patron).merge("HTTP_ACCEPT" => "application/json"))

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("application/json; charset=utf-8")
      body = JSON.parse(response.body.join)
      expect(body).to be_an(Array)
      expect(body.first).to include("title" => "A Working Paper")
      expect(body.first["series"]).to include("name" => "Working Papers")
    end
  end
end
