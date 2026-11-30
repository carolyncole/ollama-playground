# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Series, :db do
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  subject(:series) { series_repo.create(name: "Princeton Working Papers", base_url: "https://example.org/p/") }

  it "exposes the persisted attributes as readers" do
    expect(series.id).to be_a(Integer)
    expect(series.name).to eq("Princeton Working Papers")
    expect(series.created_at).to be_a(Time)
    expect(series.updated_at).to be_a(Time)
  end

  it "is immutable — there are no attribute writers" do
    expect(series).not_to respond_to(:name=)
  end

  it "exposes its papers, combined by the repo" do
    RepecwpHanami::Repos::PaperRepo.new.create(title: "A Paper", series_id: series.id)

    expect(series_repo.get(series.id).papers.map(&:title)).to contain_exactly("A Paper")
  end
end
