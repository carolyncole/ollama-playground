# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::UserRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create" do
    it "persists a user and stamps timestamps" do
      user = repo.create(provider: "entra_id", uid: "jdoe")

      expect(user.provider).to eq("entra_id")
      expect(user.uid).to eq("jdoe")
      expect(user.created_at).to be_a(Time)
      expect(user.updated_at).to be_a(Time)
    end
  end

  describe "#all" do
    it "returns every user" do
      repo.create(provider: "entra_id", uid: "jdoe")
      repo.create(provider: "entra_id", uid: "asmith")

      expect(repo.all.map(&:uid)).to contain_exactly("jdoe", "asmith")
    end
  end

  describe "#get" do
    it "returns the user with the given id" do
      user = repo.create(provider: "entra_id", uid: "jdoe")

      expect(repo.get(user.id).id).to eq(user.id)
    end

    it "raises when the user does not exist" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#update" do
    it "updates the given attributes and bumps updated_at" do
      user = repo.create(provider: "entra_id", uid: "jdoe")

      updated = repo.update(user.id, role: "admin")

      expect(updated.role).to eq("admin")
      expect(updated.updated_at).to be >= user.updated_at
    end
  end

  describe "#delete" do
    it "removes the user" do
      user = repo.create(provider: "entra_id", uid: "jdoe")

      repo.delete(user.id)

      expect(repo.all).to be_empty
    end
  end

  describe "#from_omniauth" do
    it "finds the user matching the provider/uid pair" do
      user = repo.create(provider: "entra_id", uid: "jdoe")

      found = repo.from_omniauth({"provider" => "entra_id", "uid" => "jdoe"})

      expect(found.id).to eq(user.id)
    end

    it "returns nil when no user matches" do
      expect(repo.from_omniauth({"provider" => "entra_id", "uid" => "nobody"})).to be_nil
    end
  end
end
