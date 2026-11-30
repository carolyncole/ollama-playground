# frozen_string_literal: true

RSpec.describe "relations.archives", :db do
  subject(:archives) { Hanami.app["relations.archives"] }

  it "infers the schema from the archives table" do
    expect(archives.schema.map(&:name)).to contain_exactly(
      :id, :handle, :name, :maintainer_email, :description, :url, :created_at, :updated_at
    )
  end

  it "is a plain schema/dataset wrapper with no query or persistence behavior" do
    expect(archives).to be_a(RepecwpHanami::Relations::Archives)
    expect(archives.to_a).to eq([])
  end
end
