# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::PaperRepo, :db do
  subject(:repo) { described_class.new }

  describe "#create and #get" do
    it "persists a paper and loads its series via combine" do
      series = Factory[:series]

      paper = repo.create(title: "A Paper", papernumber: "001", series_id: series.id)

      found = repo.get(paper.id)
      expect(found.title).to eq("A Paper")
      expect(found.series.id).to eq(series.id)
    end

    it "leaves series nil when the paper has none" do
      paper = repo.create(title: "Orphan Paper", papernumber: "002")

      expect(repo.get(paper.id).series).to be_nil
    end
  end

  describe "#all" do
    it "returns every paper with its series combined" do
      Factory[:paper]
      Factory[:paper]

      expect(repo.all.size).to eq(2)
      expect(repo.all).to all(respond_to(:series))
    end
  end

  describe "#update" do
    it "updates the given attributes and keeps the series combined" do
      paper = Factory[:paper]

      updated = repo.update(paper.id, title: "Revised Title")

      expect(updated.title).to eq("Revised Title")
      expect(updated.series.id).to eq(paper.series_id)
    end
  end

  describe "#delete" do
    it "removes the paper" do
      paper = Factory[:paper]

      repo.delete(paper.id)

      expect(repo.all).to be_empty
    end
  end

  describe "#import" do
    it "creates one paper per CSV row" do
      csv_path = SPEC_ROOT.join("fixtures/papers.csv")

      created = repo.import(csv_path)

      expect(created.map(&:papernumber)).to contain_exactly("wp-import-1", "wp-import-2")
      expect(repo.all.size).to eq(2)
    end
  end
end
