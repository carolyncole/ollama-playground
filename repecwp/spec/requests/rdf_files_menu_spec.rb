require "rails_helper"

# Covers the two links in the "RDF Files" menu
# (app/views/pul-assets/_menu.html.erb): "Archive Description"
# (/priarch.rdf) and "Series Listings" (/priseri.rdf). Neither the
# underlying .rdf responses nor these legacy aliases had any test coverage.
RSpec.describe "RDF Files menu", type: :request do
  describe "Archive Description (/priarch.rdf)" do
    let!(:archive) do
      Archive.create!(
        handle: "RePEc:pu",
        name: "Princeton Economics",
        maintainer_email: "econ@princeton.edu",
        description: "The RePEc archive for Princeton's economics department.",
        url: "https://www.princeton.edu/repec/pu"
      )
    end

    it "is reachable by a guest, with no sign in required" do
      get "/priarch.rdf"
      expect(response).to have_http_status(:ok)
    end

    it "returns the same ReDIF content as GET /archives.rdf" do
      get "/priarch.rdf"
      expect(response.content_type).to eq("text/plain; charset=utf-8")
      expect(response.body).to eq("Template-type: ReDIF-Archive 1.0\n" \
        "Handle: RePEc:pu\n" \
        "Name: Princeton Economics\n" \
        "Maintainer-Email: econ@princeton.edu\n" \
        "Description: The RePEc archive for Princeton's economics department.\n" \
        "URL: https://www.princeton.edu/repec/pu\n")
    end

    it "lists every archive, not just the first" do
      Archive.create!(
        handle: "RePEc:other",
        name: "Other Archive",
        maintainer_email: "other@example.org",
        description: "Another archive.",
        url: "https://example.org/repec/other"
      )

      get "/priarch.rdf"

      expect(response.body).to include("Handle: RePEc:pu")
      expect(response.body).to include("Handle: RePEc:other")
    end
  end

  describe "Series Listings (/priseri.rdf)" do
    let!(:series) do
      Series.create!(
        name: "Working Papers",
        provider_name: "Princeton University Department of Economics",
        provider_homepage: "https://economics.princeton.edu",
        provider_institution: "Princeton University",
        maintainer_name: "Econ IT",
        maintainer_email: "econ-it@princeton.edu",
        series_type: "ReDIF-Paper",
        handle: "wp",
        sectionurlid: "wp",
        base_url: "https://www.princeton.edu/repec/wp/",
        pri_handle: "pu"
      )
    end

    it "is reachable by a guest, with no sign in required" do
      get "/priseri.rdf"
      expect(response).to have_http_status(:ok)
    end

    it "returns the same ReDIF content as GET /series.rdf" do
      get "/priseri.rdf"
      expect(response.content_type).to eq("text/plain; charset=utf-8")
      expect(response.body).to eq("Template-type: ReDIF-Series 1.0\n" \
        "Name: Working Papers\n" \
        "Provider-Name: Princeton University Department of Economics\n" \
        "Provider-Homepage: https://economics.princeton.edu\n" \
        "Provider-Institution: Princeton University\n" \
        "Maintainer-Name: Econ IT\n" \
        "Maintainer-Email: econ-it@princeton.edu\n" \
        "Type: ReDIF-Paper\n" \
        "Handle: wp\n\n")
    end

    it "lists every series, not just the first" do
      Series.create!(
        name: "Other Series",
        provider_name: "Other Provider",
        provider_homepage: "https://example.org",
        provider_institution: "Other University",
        maintainer_name: "Other IT",
        maintainer_email: "other-it@example.org",
        series_type: "ReDIF-Paper",
        handle: "other",
        sectionurlid: "other",
        base_url: "https://example.org/repec/other/",
        pri_handle: "ot"
      )

      get "/priseri.rdf"

      expect(response.body).to include("Name: Working Papers")
      expect(response.body).to include("Name: Other Series")
    end
  end
end
