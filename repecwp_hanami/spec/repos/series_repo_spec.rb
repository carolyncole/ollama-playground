# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::SeriesRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists and retrieves a series" do
      series = repo.create(name: "NBER Working Papers", base_url: "https://example.org/wp/")

      expect(repo.get(series.id)).to have_attributes(name: "NBER Working Papers")
    end
  end

  describe "#all" do
    it "lists every series" do
      repo.create(name: "One")
      repo.create(name: "Two")

      expect(repo.all.map(&:name)).to contain_exactly("One", "Two")
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      series = repo.create(name: "Old Name")

      updated = repo.update(series.id, name: "New Name")

      expect(updated.name).to eq("New Name")
    end
  end

  describe "#delete" do
    it "removes the series" do
      series = repo.create(name: "Temporary")

      repo.delete(series.id)

      expect { repo.get(series.id) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end
end
