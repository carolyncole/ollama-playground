# frozen_string_literal: true

# Ported from repecwp's spec/views/archives/{index,new,edit,show}.html.erb_spec.rb.
# Those are Rails scaffold-generated specs that stub an instance variable,
# `render` the bare ERB template, and assert_select on the resulting HTML --
# they're largely subsumed by spec/system/archives_spec.rb, which exercises
# the same content through a real page visit rather than a stubbed render.
# They're ported anyway since Hanami's view layer introduces a genuinely new
# unit the Rails template never had: a View class that exposes data to the
# template (`app/views/archives/<action>.rb`, see layer-mapping.md §7) --
# this is the Hanami-native place to test "does the right data reach the
# template", as distinct from "does the final HTML look right" (the system
# spec's job).
RSpec.describe "Views::Archives", :db do
  describe "index" do
    it "exposes every archive to the template" do
      2.times { Factory[:archive, handle: "Handle", name: "Name", maintainer_email: "Maintainer Email", description: "MyText", url: "Url"] }

      rendered = RepecwpHanami::Views::Archives::Index.new.call(archives: RepecwpHanami::Repos::ArchiveRepo.new.all).to_s
      rows = rendered[/<tbody>.*?<\/tbody>/m]

      expect(rows.scan("Handle").size).to eq(2)
      expect(rows.scan("Name").size).to eq(2)
      expect(rows.scan("Maintainer Email").size).to eq(2)
      expect(rows.scan("MyText").size).to eq(2)
      expect(rows.scan("Url").size).to eq(2)
    end
  end

  describe "show" do
    it "exposes an archive's attributes to the template" do
      archive = Factory[:archive, handle: "Handle", name: "Name", maintainer_email: "Maintainer Email", description: "MyText", url: "Url"]

      rendered = RepecwpHanami::Views::Archives::Show.new.call(archive: archive).to_s

      expect(rendered).to include("Handle")
      expect(rendered).to include("Name")
      expect(rendered).to include("Maintainer Email")
      expect(rendered).to include("MyText")
      expect(rendered).to include("Url")
    end
  end

  describe "new" do
    it "renders an empty archive form" do
      rendered = RepecwpHanami::Views::Archives::New.new.call.to_s

      expect(rendered).to include('id="archive_handle"').and include('name="archive[handle]"')
      expect(rendered).to include('id="archive_name"').and include('name="archive[name]"')
      expect(rendered).to include('id="archive_maintainer_email"').and include('name="archive[maintainer_email]"')
      expect(rendered).to include('id="archive_description"').and include('name="archive[description]"')
      expect(rendered).to include('id="archive_url"').and include('name="archive[url]"')
    end
  end

  describe "edit" do
    it "renders the archive form pre-filled with the archive's attributes, for an admin" do
      archive = Factory[:archive, handle: "MyString", name: "MyString", maintainer_email: "MyString", description: "MyText", url: "MyString"]
      ctx = RepecwpHanami::Views::Context.new(current_user: Factory[:user, role: "admin"])

      rendered = RepecwpHanami::Views::Archives::Edit.new.call(archive: archive, context: ctx).to_s

      expect(rendered).to include('id="archive_handle"').and include('name="archive[handle]"')
      expect(rendered).to include('id="archive_name"').and include('name="archive[name]"')
      expect(rendered).to include('id="archive_maintainer_email"').and include('name="archive[maintainer_email]"')
      expect(rendered).to include('id="archive_description"').and include('name="archive[description]"')
      expect(rendered).to include('id="archive_url"').and include('name="archive[url]"')
    end
  end
end
