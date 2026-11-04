# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::UserRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists a user" do
      user = repo.create(provider: "cas", uid: "jdoe", role: "admin")

      expect(repo.get(user.id)).to have_attributes(provider: "cas", uid: "jdoe", role: "admin")
    end
  end

  describe "#all" do
    it "returns every user" do
      Factory[:user]
      Factory[:user]

      expect(repo.all.size).to eq(2)
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      user = Factory[:user]

      updated = repo.update(user.id, role: "admin")

      expect(updated.role).to eq("admin")
    end
  end

  describe "#from_omniauth" do
    it "finds the user matching the omniauth hash's provider and uid" do
      user = Factory[:user, provider: "cas", uid: "jdoe"]

      found = repo.from_omniauth({"provider" => "cas", "uid" => "jdoe"})

      expect(found.id).to eq(user.id)
    end

    it "returns nil when no user matches" do
      expect(repo.from_omniauth({"provider" => "cas", "uid" => "nobody"})).to be_nil
    end
  end

  describe "#delete" do
    it "removes the user" do
      user = Factory[:user]

      repo.delete(user.id)

      expect(repo.all).to be_empty
    end
  end
end
