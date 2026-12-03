# frozen_string_literal: true

require "tempfile"

RSpec.describe RepecwpHanami::Repos::PaperRepo, :db do
  subject(:repo) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  describe "#create and #get" do
    it "persists and retrieves a paper combined with its series" do
      series = series_repo.create(name: "NBER", base_url: "https://example.org/wp/")
      paper = repo.create(title: "A Paper", papernumber: "001", series_id: series.id)

      fetched = repo.get(paper.id)

      expect(fetched.title).to eq("A Paper")
      expect(fetched.series.name).to eq("NBER")
    end
  end

  describe "#all" do
    it "lists every paper, combined with its series" do
      series = series_repo.create(name: "NBER")
      repo.create(title: "One", series_id: series.id)
      repo.create(title: "Two")

      expect(repo.all.map(&:title)).to contain_exactly("One", "Two")
      expect(repo.all.find { |p| p.title == "One" }.series.name).to eq("NBER")
    end
  end

  describe "#update" do
    it "updates the given attributes" do
      paper = repo.create(title: "Old Title")

      updated = repo.update(paper.id, title: "New Title")

      expect(updated.title).to eq("New Title")
    end
  end

  describe "#delete" do
    it "removes the paper" do
      paper = repo.create(title: "Temporary")

      repo.delete(paper.id)

      expect { repo.get(paper.id) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#import" do
    it "creates one paper per CSV row" do
      Tempfile.create(["papers", ".csv"]) do |file|
        file.write("title,papernumber\nPaper One,101\nPaper Two,102\n")
        file.flush

        repo.import(file.path)
      end

      expect(repo.all.map(&:papernumber)).to contain_exactly("101", "102")
    end
  end
end
