# frozen_string_literal: true

RSpec.describe RepecwpHanami::Relations::Archives, :db do
  subject(:relation) { Hanami.app["relations.archives"] }

  it "maps the archives table's columns" do
    expect(relation.schema.attributes.map(&:name)).to include(
      :id, :handle, :name, :maintainer_email, :description, :url, :created_at, :updated_at
    )
  end

  it "has no associations" do
    expect(relation.associations.elements).to be_empty
  end
end
