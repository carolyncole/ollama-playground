# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Paper, :db do
  let(:repo) { RepecwpHanami::Repos::PaperRepo.new }

  describe "#format_file_url" do
    it "joins the series' base_url and the paper's papernumber" do
      series = Factory[:series, base_url: "https://example.org/papers/"]
      paper = repo.create(papernumber: "007", series_id: series.id)

      expect(repo.get(paper.id).format_file_url).to eq("https://example.org/papers/007")
    end

    it "returns nil when the paper has no series" do
      paper = repo.create(papernumber: "007")

      expect(repo.get(paper.id).format_file_url).to be_nil
    end
  end

  describe "#check_url" do
    it "GETs the paper's url when present" do
      paper = repo.create(url: "https://example.org/paper.pdf")
      response = instance_double(Faraday::Response)
      allow(Faraday).to receive(:get).with("https://example.org/paper.pdf").and_return(response)

      expect(repo.get(paper.id).check_url).to eq(response)
    end

    it "does nothing when the paper has no url" do
      paper = repo.create(papernumber: "007")
      allow(Faraday).to receive(:get)

      repo.get(paper.id).check_url

      expect(Faraday).not_to have_received(:get)
    end
  end
end
