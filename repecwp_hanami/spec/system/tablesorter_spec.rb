# frozen_string_literal: true

# Ported from repecwp's spec/features/tablesorter_spec.rb: end-to-end
# coverage for the jquery-tablesorter behavior on the three resource
# listing tables that use it (series#index, archives#index, papers#index).
# Clicking a column header sorts the rows, and typing into that column's
# filter-row input narrows the visible rows to matches.
#
# `js: true` runs this against the real `:selenium_headless` driver (see
# spec/support/features.rb) -- jQuery + the jquery-tablesorter plugin are
# loaded from a CDN in app/templates/layouts/app.html.erb, same as the
# Rails app's own Sprockets-bundled copy. The `before { visit ... }` hooks
# from the original spec stay inlined into each example rather than a
# shared `before` block, a holdover from when this suite had to protect
# against a hook-level error being reported as a real failure instead of
# `pending` -- no longer load-bearing now that these pass for real, but
# harmless to leave as-is.
RSpec.describe "jquery-tablesorter", type: :feature, js: true, db: true do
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

    it "sorts rows by Name ascending, then descending, when the header is clicked" do
      visit series_index_path
      expect(row_texts.first).to include("Bravo Series")

      click_header(0)
      expect(row_texts.first).to include("Alpha Series")
      expect(row_texts.last).to include("Bravo Series")

      click_header(0)
      expect(row_texts.first).to include("Bravo Series")
      expect(row_texts.last).to include("Alpha Series")
    end

    it "filters rows down to the ones matching the Name filter" do
      visit series_index_path
      filter_column(0, "Bravo")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Bravo Series")
    end

    it "searches with a case-insensitive partial match, and clears back to every row" do
      visit series_index_path
      filter_column(0, "SERIES") # uppercase substring, matches both -- not a prefix of either name

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(0, "nonexistent")
      expect(row_texts).to be_empty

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

    it "sorts rows by Handle ascending when the header is clicked" do
      visit archives_path
      expect(row_texts.first).to include("RePEc:z")

      click_header(0)
      expect(row_texts.first).to include("RePEc:a")
      expect(row_texts.last).to include("RePEc:z")
    end

    it "filters rows down to the ones matching the Handle filter" do
      visit archives_path
      filter_column(0, "RePEc:z")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Zulu Archive")
    end

    it "searches with a case-insensitive partial match, and clears back to every row" do
      visit archives_path
      filter_column(1, "archive") # lowercase substring of the Name column, matches both

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(1, "nonexistent")
      expect(row_texts).to be_empty

      filter_column(1, "")
      rows = row_texts
      expect(rows.size).to eq(2)
      expect(rows.join).to include("Alpha Archive").and include("Zulu Archive")
    end
  end

  describe "Papers index" do
    let!(:series) do
      RepecwpHanami::Repos::SeriesRepo.new.create(name: "Working Papers", sectionurlid: "wp", base_url: "https://example.org/wp/")
    end
    let!(:zeta) { RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "Zeta Paper") }
    let!(:alpha) { RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "Alpha Paper") }

    def sign_in_and_visit_papers
      # papers#index is not public -- any signed-in user can reach it.
      sign_in RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil)
      visit papers_path
    end

    it "sorts rows by Title ascending when the header is clicked" do
      sign_in_and_visit_papers
      expect(row_texts.first).to include("Zeta Paper")

      click_header(0)
      expect(row_texts.first).to include("Alpha Paper")
      expect(row_texts.last).to include("Zeta Paper")
    end

    it "filters rows down to the ones matching the Title filter" do
      sign_in_and_visit_papers
      filter_column(0, "Zeta")

      rows = row_texts
      expect(rows.size).to eq(1)
      expect(rows.first).to include("Zeta Paper")
    end

    it "searches with a case-insensitive partial match, and clears back to every row" do
      sign_in_and_visit_papers
      filter_column(0, "paper") # lowercase substring, matches both -- not a prefix of either title

      rows = row_texts
      expect(rows.size).to eq(2)

      filter_column(0, "nonexistent")
      expect(row_texts).to be_empty

      filter_column(0, "")
      rows = row_texts
      expect(rows.size).to eq(2)
      expect(rows.join).to include("Alpha Paper").and include("Zeta Paper")
    end
  end
end
