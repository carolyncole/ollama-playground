# frozen_string_literal: true

RSpec.describe "relations.series", :db do
  subject(:series) { Hanami.app["relations.series"] }

  it "infers the schema from the series table" do
    expect(series.schema.map(&:name)).to contain_exactly(
      :id, :name, :provider_name, :provider_homepage, :provider_institution,
      :maintainer_name, :maintainer_email, :series_type, :handle, :sectionurlid,
      :base_url, :pri_handle, :created_at, :updated_at
    )
  end

  it "declares a has_many :papers association" do
    expect(series.associations[:papers]).not_to be_nil
  end

  it "is a plain schema/dataset wrapper with no query or persistence behavior" do
    expect(series).to be_a(RepecwpHanami::Relations::Series)
    expect(series.to_a).to eq([])
  end
end
