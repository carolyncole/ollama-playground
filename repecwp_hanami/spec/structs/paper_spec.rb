# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Paper, :db do
  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  subject(:paper) { paper_repo.create(title: "A Test Paper", papernumber: "123") }

  it "exposes the persisted attributes as readers" do
    expect(paper.id).to be_a(Integer)
    expect(paper.title).to eq("A Test Paper")
    expect(paper.papernumber).to eq("123")
    expect(paper.created_at).to be_a(Time)
    expect(paper.updated_at).to be_a(Time)
  end

  it "is immutable — there are no attribute writers" do
    expect(paper).not_to respond_to(:title=)
  end

  describe "#format_file_url" do
    it "builds the file URL from the series' base_url and this paper's papernumber" do
      series = series_repo.create(name: "Princeton Working Papers", base_url: "https://example.org/p/")
      with_series = paper_repo.create(title: "A Test Paper", papernumber: "123", series_id: series.id)

      found = paper_repo.get(with_series.id)

      expect(found.format_file_url).to eq("https://example.org/p/123")
    end

    it "returns nil when the paper has no series" do
      expect(paper_repo.get(paper.id).format_file_url).to be_nil
    end
  end

  describe "#check_url" do
    it "returns nil when the paper has no url" do
      expect(paper.check_url).to be_nil
    end

    it "performs a GET request against the paper's url" do
      with_url = paper_repo.create(title: "A Test Paper", url: "https://example.org/paper.pdf")
      response = instance_double(Faraday::Response)
      allow(Faraday).to receive(:get).with("https://example.org/paper.pdf").and_return(response)

      expect(paper_repo.get(with_url.id).check_url).to eq(response)
    end
  end
end
