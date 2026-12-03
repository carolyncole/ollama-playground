# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::ArchiveRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists and retrieves an archive" do
      archive = repo.create(handle: "RePEc:example", name: "Example Archive")

      expect(repo.get(archive.id)).to have_attributes(name: "Example Archive")
    end
  end

  describe "#all" do
    it "lists every archive" do
      repo.create(name: "One")
      repo.create(name: "Two")

      expect(repo.all.map(&:name)).to contain_exactly("One", "Two")
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      archive = repo.create(name: "Old Name")

      updated = repo.update(archive.id, name: "New Name")

      expect(updated.name).to eq("New Name")
    end
  end

  describe "#delete" do
    it "removes the archive" do
      archive = repo.create(name: "Temporary")

      repo.delete(archive.id)

      expect { repo.get(archive.id) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end
end
