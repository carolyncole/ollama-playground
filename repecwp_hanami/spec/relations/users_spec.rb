# frozen_string_literal: true

RSpec.describe "relations.users", :db do
  subject(:users) { Hanami.app["relations.users"] }

  it "infers the schema from the users table" do
    expect(users.schema.map(&:name)).to contain_exactly(
      :id, :current_sign_in_at, :last_sign_in_at, :created_at, :updated_at, :provider, :uid, :role
    )
  end

  it "is a plain schema/dataset wrapper with no query or persistence behavior" do
    expect(users).to be_a(RepecwpHanami::Relations::Users)
    expect(users.to_a).to eq([])
  end
end
