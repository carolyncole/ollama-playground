# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::UserRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists a new user and stamps timestamps" do
      user = repo.create(provider: "orcid", uid: "0000-0000-0000-0001")

      expect(user.uid).to eq("0000-0000-0000-0001")
      expect(user.created_at).not_to be_nil
      expect(user.updated_at).not_to be_nil
    end

    it "increases the count" do
      expect { repo.create(uid: "a-user") }
        .to change { repo.count }.by(1)
    end
  end

  describe "#all" do
    it "returns every user" do
      repo.create(uid: "first")
      repo.create(uid: "second")

      expect(repo.all.map(&:uid)).to contain_exactly("first", "second")
    end
  end

  describe "#get" do
    it "returns the user with the given id" do
      created = repo.create(uid: "findable")

      expect(repo.get(created.id).uid).to eq("findable")
    end

    it "raises when no user has that id" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#last" do
    it "returns the most recently inserted user" do
      repo.create(uid: "older")
      newest = repo.create(uid: "newest")

      expect(repo.last.id).to eq(newest.id)
    end
  end

  describe "#update" do
    it "merges the given attributes and bumps updated_at" do
      user = repo.create(uid: "original", role: nil)

      updated = repo.update(user.id, role: "admin")

      expect(updated.role).to eq("admin")
      expect(updated.updated_at).to be >= user.updated_at
    end
  end

  describe "#delete" do
    it "removes the user" do
      user = repo.create(uid: "temporary")

      expect { repo.delete(user.id) }
        .to change { repo.count }.by(-1)
    end
  end
end
