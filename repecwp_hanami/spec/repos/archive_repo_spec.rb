# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::ArchiveRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists a new archive and stamps timestamps" do
      archive = repo.create(name: "Pliny Fisk Collection", handle: "RePEc:pri")

      expect(archive.name).to eq("Pliny Fisk Collection")
      expect(archive.created_at).not_to be_nil
      expect(archive.updated_at).not_to be_nil
    end

    it "increases the count" do
      expect { repo.create(name: "An Archive") }
        .to change { repo.count }.by(1)
    end
  end

  describe "#all" do
    it "returns every archive" do
      repo.create(name: "First")
      repo.create(name: "Second")

      expect(repo.all.map(&:name)).to contain_exactly("First", "Second")
    end
  end

  describe "#get" do
    it "returns the archive with the given id" do
      created = repo.create(name: "Findable")

      expect(repo.get(created.id).name).to eq("Findable")
    end

    it "raises when no archive has that id" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#last" do
    it "returns the most recently inserted archive" do
      repo.create(name: "Older")
      newest = repo.create(name: "Newest")

      expect(repo.last.id).to eq(newest.id)
    end
  end

  describe "#update" do
    it "merges the given attributes and bumps updated_at" do
      archive = repo.create(name: "Original")

      updated = repo.update(archive.id, name: "Renamed")

      expect(updated.name).to eq("Renamed")
      expect(updated.updated_at).to be >= archive.updated_at
    end
  end

  describe "#delete" do
    it "removes the archive" do
      archive = repo.create(name: "Temporary")

      expect { repo.delete(archive.id) }
        .to change { repo.count }.by(-1)
    end
  end
end
