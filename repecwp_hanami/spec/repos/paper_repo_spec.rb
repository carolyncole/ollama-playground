# frozen_string_literal: true

RSpec.describe RepecwpHanami::Repos::PaperRepo, :db do
  subject(:repo) { described_class.new }

  let(:series) { RepecwpHanami::Repos::SeriesRepo.new.create(name: "Working Papers") }

  describe "#create" do
    it "persists a new paper and stamps timestamps" do
      paper = repo.create(title: "A Theory of Everything", series_id: series.id)

      expect(paper.title).to eq("A Theory of Everything")
      expect(paper.series_id).to eq(series.id)
      expect(paper.created_at).not_to be_nil
      expect(paper.updated_at).not_to be_nil
    end

    it "increases the count" do
      expect { repo.create(title: "A Paper") }
        .to change { repo.count }.by(1)
    end
  end

  describe "#all" do
    it "returns every paper" do
      repo.create(title: "First")
      repo.create(title: "Second")

      expect(repo.all.map(&:title)).to contain_exactly("First", "Second")
    end
  end

  describe "#get" do
    it "returns the paper with the given id" do
      created = repo.create(title: "Findable")

      expect(repo.get(created.id).title).to eq("Findable")
    end

    it "raises when no paper has that id" do
      expect { repo.get(-1) }.to raise_error(ROM::TupleCountMismatchError)
    end
  end

  describe "#last" do
    it "returns the most recently inserted paper" do
      repo.create(title: "Older")
      newest = repo.create(title: "Newest")

      expect(repo.last.id).to eq(newest.id)
    end
  end

  describe "#update" do
    it "merges the given attributes and bumps updated_at" do
      paper = repo.create(title: "Original")

      updated = repo.update(paper.id, title: "Renamed")

      expect(updated.title).to eq("Renamed")
      expect(updated.updated_at).to be >= paper.updated_at
    end
  end

  describe "#delete" do
    it "removes the paper" do
      paper = repo.create(title: "Temporary")

      expect { repo.delete(paper.id) }
        .to change { repo.count }.by(-1)
    end
  end
end
