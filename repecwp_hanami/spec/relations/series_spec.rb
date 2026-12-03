# frozen_string_literal: true

RSpec.describe RepecwpHanami::Relations::Series, :db do
  subject(:relation) { Hanami.app["relations.series"] }

  it "maps the series table's columns" do
    expect(relation.schema.attributes.map(&:name)).to include(
      :id, :name, :base_url, :handle, :created_at, :updated_at
    )
  end

  it "has many papers" do
    expect(relation.associations.key?(:papers)).to be(true)
  end
end
