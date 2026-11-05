# frozen_string_literal: true

# Ported from repecwp's spec/views/series/{index,new,edit,show}.html.erb_spec.rb.
# Same rationale as spec/views/archives_spec.rb: these are thin, largely
# redundant with spec/system/series_spec.rb, but ported anyway to cover the
# Hanami-native View/exposure layer those Rails scaffold specs have no
# equivalent of.
RSpec.describe "Views::Series", :db do
  describe "index" do
    it "exposes every series to the template" do
      Factory[:series, name: "Foo", provider_institution: "pri:wwww", handle: "handle2"]
      Factory[:series, name: "Bar", provider_institution: "pri:zzzz", handle: "handle1"]

      rendered = RepecwpHanami::Views::Series::Index.new.call(series: RepecwpHanami::Repos::SeriesRepo.new.all).to_s

      expect(rendered).to include("Foo")
      expect(rendered).to include("Bar")
    end
  end

  describe "show" do
    it "exposes a series' attributes, and its papers, to the template" do
      series = Factory[:series, name: "Foo", provider_institution: "pri:wwww", handle: "handle2", provider_homepage: "http://example.com"]
      paper = Factory[:paper, series: series, title: "A Working Paper"]

      rendered = RepecwpHanami::Views::Series::Show.new.call(series: series, papers: [paper]).to_s

      expect(rendered).to include("Foo")
      expect(rendered).to include("pri:wwww")
      expect(rendered).to include("handle2")
      expect(rendered).to include("A Working Paper")
    end
  end

  describe "new" do
    it "renders an empty series form" do
      rendered = RepecwpHanami::Views::Series::New.new.call.to_s

      expect(rendered).to include('id="series_name"').and include('name="series[name]"')
      expect(rendered).to include('id="series_provider_institution"').and include('name="series[provider_institution]"')
      expect(rendered).to include('id="series_handle"').and include('name="series[handle]"')
    end
  end

  describe "edit" do
    it "renders the series form pre-filled with the series' attributes, for an admin" do
      series = Factory[:series, name: "Foo", provider_institution: "pri:wwww", handle: "handle2"]
      ctx = RepecwpHanami::Views::Context.new(current_user: Factory[:user, role: "admin"])

      rendered = RepecwpHanami::Views::Series::Edit.new.call(series: series, context: ctx).to_s

      expect(rendered).to include('id="series_name"').and include('name="series[name]"')
      expect(rendered).to include('id="series_provider_institution"').and include('name="series[provider_institution]"')
      expect(rendered).to include('id="series_handle"').and include('name="series[handle]"')
    end
  end
end
