# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::SeriesRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists a series" do
      series = repo.create(name: "Discussion Papers", base_url: "https://example.org/dp/")

      expect(repo.get(series.id)).to have_attributes(name: "Discussion Papers", base_url: "https://example.org/dp/")
    end
  end

  describe "#all" do
    it "returns every series" do
      Factory[:series]
      Factory[:series]

      expect(repo.all.size).to eq(2)
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      series = Factory[:series]

      updated = repo.update(series.id, name: "Renamed Series")

      expect(updated.name).to eq("Renamed Series")
    end
  end

  describe "#delete" do
    it "removes the series" do
      series = Factory[:series]

      repo.delete(series.id)

      expect(repo.all).to be_empty
    end
  end
end
