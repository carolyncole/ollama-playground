# frozen_string_literal: true

require "tempfile"

RSpec.describe RepecwpHanami::Repos::PaperRepo, :db do
  subject(:repo) { described_class.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }

  describe "#create" do
    it "persists a paper and stamps timestamps" do
      paper = repo.create(title: "A Test Paper", papernumber: "123")

      expect(paper.title).to eq("A Test Paper")
      expect(paper.papernumber).to eq("123")
      expect(paper.created_at).to be_a(Time)
      expect(paper.updated_at).to be_a(Time)
    end
  end

  describe "#all" do
    it "returns every paper" do
      repo.create(title: "Paper One")
      repo.create(title: "Paper Two")

      expect(repo.all.map(&:title)).to contain_exactly("Paper One", "Paper Two")
    end
  end

  describe "#get" do
    it "returns the paper with the given id, combined with its series" do
      series = series_repo.create(name: "Princeton Working Papers", base_url: "https://example.org/p/")
      paper = repo.create(title: "A Test Paper", papernumber: "123", series_id: series.id)

      found = repo.get(paper.id)

      expect(found.id).to eq(paper.id)
      expect(found.series.id).to eq(series.id)
    end

    it "raises when the paper does not exist" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#update" do
    it "updates the given attributes and bumps updated_at" do
      paper = repo.create(title: "A Test Paper")

      updated = repo.update(paper.id, title: "An Updated Test Paper")

      expect(updated.title).to eq("An Updated Test Paper")
      expect(updated.updated_at).to be >= paper.updated_at
    end
  end

  describe "#delete" do
    it "removes the paper" do
      paper = repo.create(title: "A Test Paper")

      repo.delete(paper.id)

      expect(repo.all).to be_empty
    end
  end

  describe "#import" do
    it "creates one paper per CSV row" do
      file = Tempfile.new(["papers", ".csv"])
      file.write("title,papernumber\nImported One,111\nImported Two,222\n")
      file.flush

      repo.import(file.path)

      expect(repo.all.map(&:papernumber)).to contain_exactly("111", "222")
    ensure
      file&.close!
    end
  end
end
