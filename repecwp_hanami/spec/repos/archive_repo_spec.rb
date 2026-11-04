# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::ArchiveRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists an archive and sets timestamps" do
      archive = repo.create(name: "RePEc Archive", handle: "RePEc:test", url: "https://example.org")

      expect(repo.get(archive.id)).to have_attributes(
        name: "RePEc Archive",
        handle: "RePEc:test",
        url: "https://example.org"
      )
      expect(archive.created_at).not_to be_nil
      expect(archive.updated_at).not_to be_nil
    end
  end

  describe "#all" do
    it "returns every archive" do
      Factory[:archive]
      Factory[:archive]

      expect(repo.all.size).to eq(2)
    end
  end

  describe "#update" do
    it "updates the given attributes and bumps updated_at" do
      archive = Factory[:archive]

      updated = repo.update(archive.id, name: "Renamed Archive")

      expect(updated.name).to eq("Renamed Archive")
      expect(updated.updated_at).to be > archive.updated_at
    end
  end

  describe "#delete" do
    it "removes the archive" do
      archive = Factory[:archive]

      repo.delete(archive.id)

      expect(repo.all).to be_empty
    end
  end
end
