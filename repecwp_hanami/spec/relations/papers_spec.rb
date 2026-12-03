# frozen_string_literal: true

RSpec.describe RepecwpHanami::Relations::Papers, :db do
  subject(:relation) { Hanami.app["relations.papers"] }

  it "maps the papers table's columns" do
    expect(relation.schema.attributes.map(&:name)).to include(
      :id, :title, :papernumber, :series_id, :url, :created_at, :updated_at
    )
  end

  it "belongs to a series" do
    expect(relation.associations.key?(:series)).to be(true)
  end
end
