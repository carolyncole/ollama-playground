# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::User, :db do
  let(:user_repo) { RepecwpHanami::Repos::UserRepo.new }

  subject(:user) { user_repo.create(provider: "entra_id", uid: "jdoe") }

  it "exposes the persisted attributes as readers" do
    expect(user.id).to be_a(Integer)
    expect(user.provider).to eq("entra_id")
    expect(user.uid).to eq("jdoe")
    expect(user.created_at).to be_a(Time)
    expect(user.updated_at).to be_a(Time)
  end

  it "is immutable — there are no attribute writers" do
    expect(user).not_to respond_to(:uid=)
  end

  describe "#admin?" do
    it "is true when role is admin" do
      admin = user_repo.create(provider: "entra_id", uid: "asmith", role: "admin")

      expect(admin.admin?).to be(true)
    end

    it "is false otherwise" do
      expect(user.admin?).to be(false)
    end
  end

  describe "#to_s" do
    it "returns the uid" do
      expect(user.to_s).to eq("jdoe")
    end
  end
end
