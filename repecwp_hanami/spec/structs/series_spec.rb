# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Series, :db do
  let(:repo) { RepecwpHanami::Repos::SeriesRepo.new }

  it "exposes the series' own attributes" do
    series = repo.create(name: "NBER Working Papers", base_url: "https://example.org/wp/")

    expect(series).to have_attributes(
      name: "NBER Working Papers",
      base_url: "https://example.org/wp/"
    )
  end
end
