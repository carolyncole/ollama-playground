# frozen_string_literal: true

RSpec.describe RepecwpHanami::Relations::Users, :db do
  subject(:relation) { Hanami.app["relations.users"] }

  it "maps the users table's columns" do
    expect(relation.schema.attributes.map(&:name)).to include(
      :id, :provider, :uid, :role, :created_at, :updated_at
    )
  end

  it "has no associations" do
    expect(relation.associations.elements).to be_empty
  end
end
