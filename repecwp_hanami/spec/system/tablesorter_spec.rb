# frozen_string_literal: true

# Ported from the Rails app's spec/features/tablesorter_spec.rb.
# End-to-end coverage for the jquery-tablesorter behavior on the three
# resource listing tables that use it: series#index, archives#index, and
# papers#index. Clicking a column header sorts the rows by that column
# (toggling ascending/descending), and typing into that column's filter-row
# input narrows the visible rows to matches.
#
# Every example is `pending` -- the Hanami app has none of the index
# actions/views/templates, nor the tablesorter JS asset, yet. Un-pend each
# one as that layer gets built.
RSpec.describe "jquery-tablesorter", type: :system, js: true do
  def row_texts
    all("table.tablesorter tbody tr").map(&:text)
  end

  def click_header(column)
    find("th[data-column='#{column}']").click
    sleep 0.3
  end

  def filter_column(column, text)
    find("input.tablesorter-filter[data-column='#{column}']").set(text)
    sleep 0.5
  end

  describe "Series index" do
    let!(:bravo) do
      RepecwpHanami::Repos::SeriesRepo.new.create(name: "Bravo Series", provider_institution: "B Univ", handle: "bbb")
    end
    let!(:alpha) do
      RepecwpHanami::Repos::SeriesRepo.new.create(name: "Alpha Series", provider_institution: "A Univ", handle: "aaa")
    end

    before { visit "/series" }

    it "sorts rows by Name ascending, then descending, when the header is clicked",
       pending: "needs Actions::Series::Index, its view/template, and the tablesorter asset" do
      expect(row_texts.first).to include("Bravo Series")

      click_header(0)
      expect(row_texts.first).to include("Alpha Series")
      expect(row_texts.last).to include("Bravo Series")

      click_header(0)
      expect(row_texts.first).to include("Bravo Series")
      expect(row_texts.last).to include("Alpha Series")
    end

    it "filters rows down to the ones matching the Name filter",
       pending: "needs Actions::Series::Index, its view/template, and the tablesorter asset" do
      filter_column(0, "Bravo")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Bravo Series")
    end

    it "searches with a case-insensitive partial match, and clears back to every row",
       pending: "needs Actions::Series::Index, its view/template, and the tablesorter asset" do
      filter_column(0, "SERIES") # uppercase substring, matches both -- not a prefix of either name

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(0, "nonexistent")
      expect(row_texts).to be_empty

      filter_column(0, "bra")
      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.join).to include("Bravo Series")

      filter_column(0, "")
      rows = row_texts
      expect(rows.size).to eq(2)
      expect(rows.join).to include("Alpha Series").and include("Bravo Series")
    end
  end

  describe "Archives index" do
    let!(:zulu) do
      RepecwpHanami::Repos::ArchiveRepo.new.create(
        handle: "RePEc:z", name: "Zulu Archive", maintainer_email: "z@example.org",
        description: "d", url: "https://example.org/z"
      )
    end
    let!(:alpha) do
      RepecwpHanami::Repos::ArchiveRepo.new.create(
        handle: "RePEc:a", name: "Alpha Archive", maintainer_email: "a@example.org",
        description: "d", url: "https://example.org/a"
      )
    end

    before { visit "/archives" }

    it "sorts rows by Handle ascending when the header is clicked",
       pending: "needs Actions::Archives::Index, its view/template, and the tablesorter asset" do
      expect(row_texts.first).to include("RePEc:z")

      click_header(0)
      expect(row_texts.first).to include("RePEc:a")
      expect(row_texts.last).to include("RePEc:z")
    end

    it "filters rows down to the ones matching the Handle filter",
       pending: "needs Actions::Archives::Index, its view/template, and the tablesorter asset" do
      filter_column(0, "RePEc:z")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Zulu Archive")
    end

    it "searches with a case-insensitive partial match, and clears back to every row",
       pending: "needs Actions::Archives::Index, its view/template, and the tablesorter asset" do
      filter_column(1, "archive") # lowercase substring of the Name column, matches both

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(1, "nonexistent")
      expect(row_texts).to be_empty

      filter_column(1, "zu")
      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.join).to include("Zulu Archive")

      filter_column(1, "")
      rows = row_texts
      expect(rows.size).to eq(2)
      expect(rows.join).to include("Alpha Archive").and include("Zulu Archive")
    end
  end

  describe "Papers index" do
    let!(:series) do
      RepecwpHanami::Repos::SeriesRepo.new.create(
        name: "Working Papers", sectionurlid: "wp", base_url: "https://example.org/wp/"
      )
    end
    let!(:zeta) { RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "Zeta Paper") }
    let!(:alpha) { RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "Alpha Paper") }

    before do
      # papers#index is not public -- any signed-in user can reach it.
      login_as(RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "princeton-patron", role: "reader").uid)
      visit "/papers"
    end

    it "sorts rows by Title ascending when the header is clicked",
       pending: "needs Warden+OmniAuth auth, Actions::Papers::Index, its view/template, and the tablesorter asset" do
      expect(row_texts.first).to include("Zeta Paper")

      click_header(0)
      expect(row_texts.first).to include("Alpha Paper")
      expect(row_texts.last).to include("Zeta Paper")
    end

    it "filters rows down to the ones matching the Title filter",
       pending: "needs Warden+OmniAuth auth, Actions::Papers::Index, its view/template, and the tablesorter asset" do
      filter_column(0, "Zeta")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Zeta Paper")
    end

    it "searches with a case-insensitive partial match, and clears back to every row",
       pending: "needs Warden+OmniAuth auth, Actions::Papers::Index, its view/template, and the tablesorter asset" do
      filter_column(0, "paper") # lowercase substring, matches both -- not a prefix of either title

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(0, "nonexistent")
      expect(row_texts).to be_empty

      filter_column(0, "al")
      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.join).to include("Alpha Paper")

      filter_column(0, "")
      rows = row_texts
      expect(rows.size).to eq(2)
      expect(rows.join).to include("Alpha Paper").and include("Zeta Paper")
    end
  end
end
