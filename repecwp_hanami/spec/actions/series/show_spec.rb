# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Series::Show, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  it "exposes the requested series and its attached papers to a guest" do
    series = series_repo.create(name: "Working Papers", handle: "wp", pri_handle: "pu")
    RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "A Working Paper")

    response = action.call({"id" => series.id.to_s})

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("Working Papers").and include("1 Attached Papers").and include("A Working Paper")
  end

  it "raises when the series does not exist" do
    expect { action.call({"id" => "-1"}) }.to raise_error(ROM::TupleCountMismatchError)
  end

  it "rejects a non-integer :id with 422, instead of crashing" do
    response = action.call({"id" => "not-a-number"})

    expect(response.status).to eq(422)
  end

  describe "the JSON format (Accept: application/json)" do
    it "serializes the requested series straight from its struct, including its combined papers" do
      series = series_repo.create(name: "Working Papers", handle: "wp")
      RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "A Working Paper")

      response = action.call({"id" => series.id.to_s, "HTTP_ACCEPT" => "application/json"})

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("application/json; charset=utf-8")
      body = JSON.parse(response.body.join)
      expect(body).to include("id" => series.id, "name" => "Working Papers", "handle" => "wp")
      expect(body["papers"].first).to include("title" => "A Working Paper")
    end
  end
end
