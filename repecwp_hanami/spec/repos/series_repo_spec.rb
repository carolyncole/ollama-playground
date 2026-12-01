# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::SeriesRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists a new series and stamps timestamps" do
      series = repo.create(name: "Working Papers", handle: "RePEc:pri:indrel")

      expect(series.name).to eq("Working Papers")
      expect(series.created_at).not_to be_nil
      expect(series.updated_at).not_to be_nil
    end

    it "increases the count" do
      expect { repo.create(name: "A Series") }
        .to change { repo.count }.by(1)
    end
  end

  describe "#all" do
    it "returns every series" do
      repo.create(name: "First")
      repo.create(name: "Second")

      expect(repo.all.map(&:name)).to contain_exactly("First", "Second")
    end
  end

  describe "#get" do
    it "returns the series with the given id" do
      created = repo.create(name: "Findable")

      expect(repo.get(created.id).name).to eq("Findable")
    end

    it "raises when no series has that id" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#last" do
    it "returns the most recently inserted series" do
      repo.create(name: "Older")
      newest = repo.create(name: "Newest")

      expect(repo.last.id).to eq(newest.id)
    end
  end

  describe "#update" do
    it "merges the given attributes and bumps updated_at" do
      series = repo.create(name: "Original")

      updated = repo.update(series.id, name: "Renamed")

      expect(updated.name).to eq("Renamed")
      expect(updated.updated_at).to be >= series.updated_at
    end
  end

  describe "#delete" do
    it "removes the series" do
      series = repo.create(name: "Temporary")

      expect { repo.delete(series.id) }
        .to change { repo.count }.by(-1)
    end
  end
end
