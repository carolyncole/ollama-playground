# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Paper, :db do
  let(:repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  describe "#format_file_url" do
    it "combines the series base_url with the paper's number" do
      series = series_repo.create(base_url: "https://example.org/wp/")
      paper = repo.create(papernumber: "001", series_id: series.id)

      expect(repo.get(paper.id).format_file_url).to eq("https://example.org/wp/001")
    end

    it "is nil when the paper has no series" do
      paper = repo.create(papernumber: "001")

      expect(repo.get(paper.id).format_file_url).to be_nil
    end
  end
end
