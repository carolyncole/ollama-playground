# frozen_string_literal: true

# Ported from repecwp's spec/views/papers/show.html.erb_spec.rb -- the only
# view spec repecwp had for papers. Same rationale as the archives/series
# view specs: thin and largely redundant with spec/system/papers_spec.rb, but
# ported anyway for the Hanami-native View/exposure layer.
RSpec.describe "Views::Papers", :db do
  describe "show" do
    it "exposes the paper's title to the template" do
      series = Factory[:series]
      paper = RepecwpHanami::Repos::PaperRepo.new.create(series_id: series.id, title: "Chicago")
      ctx = RepecwpHanami::Views::Context.new(current_user: Factory[:user, role: "admin"])

      rendered = RepecwpHanami::Views::Papers::Show.new.call(paper: RepecwpHanami::Repos::PaperRepo.new.get(paper.id), context: ctx).to_s

      expect(rendered).to include("Chicago")
    end
  end
end
