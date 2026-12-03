# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::User, :db do
  let(:repo) { RepecwpHanami::Repos::UserRepo.new }

  describe "#admin?" do
    it "is true when the role is admin" do
      user = repo.create(uid: "abc123", role: "admin")

      expect(user.admin?).to be(true)
    end

    it "is false for any other role" do
      user = repo.create(uid: "abc123", role: "editor")

      expect(user.admin?).to be(false)
    end

    it "is false when there is no role" do
      user = repo.create(uid: "abc123")

      expect(user.admin?).to be(false)
    end
  end

  describe "#to_s" do
    it "returns the uid" do
      user = repo.create(uid: "abc123")

      expect(user.to_s).to eq("abc123")
    end
  end
end
