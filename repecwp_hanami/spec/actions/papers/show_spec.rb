# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Show, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }

  it "exposes the requested paper, combined with its series, to a guest" do
    series = series_repo.create(name: "Working Papers", base_url: "https://example.org/p/")
    paper = paper_repo.create(
      series_id: series.id, title: "A Working Paper", papernumber: "001",
      author1first: "Jane", author1last: "Doe"
    )

    response = action.call({"id" => paper.id.to_s})

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("A Working Paper").and include("Jane").and include("Doe")
  end

  it "raises when the paper does not exist" do
    expect { action.call({"id" => "-1"}) }.to raise_error(ROM::TupleCountMismatchError)
  end

  it "rejects a non-integer :id with 422, instead of crashing" do
    response = action.call({"id" => "not-a-number"})

    expect(response.status).to eq(422)
  end
end
