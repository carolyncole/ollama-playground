# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::User, :db do
  let(:repo) { RepecwpHanami::Repos::UserRepo.new }

  describe "#admin?" do
    it "is true when role is admin" do
      user = repo.create(provider: "cas", uid: "jdoe", role: "admin")

      expect(repo.get(user.id).admin?).to be(true)
    end

    it "is false for any other role" do
      user = repo.create(provider: "cas", uid: "jdoe", role: "member")

      expect(repo.get(user.id).admin?).to be(false)
    end

    it "is false when role is nil" do
      user = repo.create(provider: "cas", uid: "jdoe")

      expect(repo.get(user.id).admin?).to be(false)
    end
  end

  describe "#to_s" do
    it "returns the uid" do
      user = repo.create(provider: "cas", uid: "jdoe")

      expect(repo.get(user.id).to_s).to eq("jdoe")
    end
  end
end
