# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::UserRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists and retrieves a user" do
      user = repo.create(provider: "entra_id", uid: "abc123")

      expect(repo.get(user.id)).to have_attributes(uid: "abc123")
    end
  end

  describe "#find_by_uid" do
    it "finds the user with the given uid" do
      repo.create(provider: "entra_id", uid: "abc123")

      expect(repo.find_by_uid("abc123")).to have_attributes(uid: "abc123")
    end

    it "returns nil when no user matches" do
      expect(repo.find_by_uid("missing")).to be_nil
    end
  end

  describe "#from_omniauth" do
    it "finds the user matching the omniauth hash's provider and uid" do
      repo.create(provider: "entra_id", uid: "abc123")

      user = repo.from_omniauth("provider" => "entra_id", "uid" => "abc123")

      expect(user).to have_attributes(uid: "abc123")
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      user = repo.create(uid: "abc123", role: nil)

      updated = repo.update(user.id, role: "admin")

      expect(updated.role).to eq("admin")
    end
  end

  describe "#delete" do
    it "removes the user" do
      user = repo.create(uid: "temp")

      repo.delete(user.id)

      expect { repo.get(user.id) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end
end
