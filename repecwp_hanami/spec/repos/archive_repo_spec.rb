# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::ArchiveRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists an archive and stamps timestamps" do
      archive = repo.create(name: "RePEc", handle: "RePEc:pri")

      expect(archive.name).to eq("RePEc")
      expect(archive.handle).to eq("RePEc:pri")
      expect(archive.created_at).to be_a(Time)
      expect(archive.updated_at).to be_a(Time)
    end
  end

  describe "#all" do
    it "returns every archive" do
      repo.create(name: "Archive One", handle: "one")
      repo.create(name: "Archive Two", handle: "two")

      expect(repo.all.map(&:name)).to contain_exactly("Archive One", "Archive Two")
    end
  end

  describe "#get" do
    it "returns the archive with the given id" do
      archive = repo.create(name: "RePEc", handle: "RePEc:pri")

      expect(repo.get(archive.id).id).to eq(archive.id)
    end

    it "raises when the archive does not exist" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#update" do
    it "updates the given attributes and bumps updated_at" do
      archive = repo.create(name: "RePEc", handle: "RePEc:pri")

      updated = repo.update(archive.id, name: "RePEc Princeton")

      expect(updated.name).to eq("RePEc Princeton")
      expect(updated.handle).to eq("RePEc:pri")
      expect(updated.updated_at).to be >= archive.updated_at
    end
  end

  describe "#delete" do
    it "removes the archive" do
      archive = repo.create(name: "RePEc", handle: "RePEc:pri")

      repo.delete(archive.id)

      expect(repo.all).to be_empty
    end
  end
end
