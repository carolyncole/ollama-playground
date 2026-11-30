# frozen_string_literal: true

RSpec.describe "relations.papers", :db do
  subject(:papers) { Hanami.app["relations.papers"] }

  it "infers the schema from the papers table" do
    expect(papers.schema.map(&:name)).to include(
      :id, :title, :papernumber, :suppress, :wpid, :series_id, :url, :created_at, :updated_at
    )
  end

  it "declares a belongs_to :series association" do
    expect(papers.associations[:series]).not_to be_nil
  end

  it "is a plain schema/dataset wrapper with no query or persistence behavior" do
    expect(papers).to be_a(RepecwpHanami::Relations::Papers)
    expect(papers.to_a).to eq([])
  end
end
