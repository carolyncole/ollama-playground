# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::SeriesRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists a series and stamps timestamps" do
      series = repo.create(name: "Princeton Working Papers", base_url: "https://example.org/p/")

      expect(series.name).to eq("Princeton Working Papers")
      expect(series.base_url).to eq("https://example.org/p/")
      expect(series.created_at).to be_a(Time)
      expect(series.updated_at).to be_a(Time)
    end
  end

  describe "#all" do
    it "returns every series" do
      repo.create(name: "Series One")
      repo.create(name: "Series Two")

      expect(repo.all.map(&:name)).to contain_exactly("Series One", "Series Two")
    end
  end

  describe "#get" do
    it "returns the series with the given id, combined with its papers" do
      series = repo.create(name: "Princeton Working Papers")
      RepecwpHanami::Repos::PaperRepo.new.create(title: "A Paper", series_id: series.id)

      found = repo.get(series.id)

      expect(found.id).to eq(series.id)
      expect(found.papers.map(&:title)).to contain_exactly("A Paper")
    end

    it "raises when the series does not exist" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#update" do
    it "updates the given attributes and bumps updated_at" do
      series = repo.create(name: "Princeton Working Papers")

      updated = repo.update(series.id, name: "Princeton Economics Working Papers")

      expect(updated.name).to eq("Princeton Economics Working Papers")
      expect(updated.updated_at).to be >= series.updated_at
    end
  end

  describe "#delete" do
    it "removes the series" do
      series = repo.create(name: "Princeton Working Papers")

      repo.delete(series.id)

      expect(repo.all).to be_empty
    end
  end
end
