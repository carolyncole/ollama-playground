# frozen_string_literal: true

# Unit specs for app/actions/series/*.rb -- see spec/actions/archives_spec.rb
# for the pattern (calling each action class directly rather than through
# the router). Request-level behavior is covered instead by
# spec/requests/series_spec.rb and spec/system/series_spec.rb.
RSpec.describe "Actions::Series", :db do
  describe "index" do
    it "is public and exposes every series" do
      Factory[:series, name: "Series One"]
      Factory[:series, name: "Series Two"]

      response = RepecwpHanami::Actions::Series::Index.new.call({})

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Series One").and include("Series Two")
    end
  end

  describe "show" do
    it "is public and exposes the series along with its papers" do
      series = Factory[:series, name: "Solo Series"]
      paper = Factory[:paper, series: series, title: "A Paper In This Series"]
      Factory[:paper, title: "A Paper In Another Series"]

      response = RepecwpHanami::Actions::Series::Show.new.call("id" => series.id.to_s)

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Solo Series").and include(paper.title)
      expect(response.body.join).not_to include("A Paper In Another Series")
    end
  end

  describe "new" do
    it "redirects a guest instead of rendering the form" do
      response = RepecwpHanami::Actions::Series::New.new.call({})

      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/")
    end

    it "renders an empty form for a signed-in user" do
      user = Factory[:user]

      response = RepecwpHanami::Actions::Series::New.new.call(warden_as(user.uid))

      expect(response.status).to eq(200)
      expect(response.body.join).to include('name="series[name]"')
    end
  end

  describe "create" do
    it "redirects a guest instead of creating anything" do
      response = RepecwpHanami::Actions::Series::Create.new.call("series" => {"name" => "Nope"})

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::SeriesRepo.new.all).to be_empty
    end

    it "creates the series and redirects to it, for a signed-in user" do
      user = Factory[:user]

      response = RepecwpHanami::Actions::Series::Create.new.call(warden_as(user.uid).merge(
        "series" => {
          "name" => "New Series", "provider_name" => "A Provider",
          "maintainer_name" => "Maintainer", "maintainer_email" => "maintainer@example.org",
          "handle" => "RePEc:test:series"
        }
      ))

      series = RepecwpHanami::Repos::SeriesRepo.new.all.first
      expect(series).to have_attributes(name: "New Series", handle: "RePEc:test:series")
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/series/#{series.id}")
      expect(response.flash.next[:notice]).to eq("Series was successfully created.")
    end

    it "never permits pri_handle/base_url, unlike the rest of the series form fields" do
      user = Factory[:user]

      RepecwpHanami::Actions::Series::Create.new.call(warden_as(user.uid).merge(
        "series" => {"name" => "New Series", "pri_handle" => "sneaky", "base_url" => "https://evil.example.org"}
      ))

      series = RepecwpHanami::Repos::SeriesRepo.new.all.first
      expect(series.base_url).not_to eq("https://evil.example.org")
    end
  end

  describe "edit" do
    it "redirects a guest instead of rendering the form" do
      series = Factory[:series]

      response = RepecwpHanami::Actions::Series::Edit.new.call("id" => series.id.to_s)

      expect(response.status).to eq(302)
    end

    it "exposes the series to a signed-in admin (the template only renders the form for one)" do
      user = Factory[:user, role: "admin"]
      series = Factory[:series, name: "Editable Series"]

      response = RepecwpHanami::Actions::Series::Edit.new.call(warden_as(user.uid).merge("id" => series.id.to_s))

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Editable Series")
    end
  end

  describe "update" do
    it "redirects a guest instead of updating anything" do
      series = Factory[:series, name: "Untouched"]

      response = RepecwpHanami::Actions::Series::Update.new.call(
        "id" => series.id.to_s, "series" => {"name" => "Changed"}
      )

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::SeriesRepo.new.get(series.id).name).to eq("Untouched")
    end

    it "updates the series and redirects to it, for a signed-in user" do
      user = Factory[:user]
      series = Factory[:series, name: "Old Name"]

      response = RepecwpHanami::Actions::Series::Update.new.call(warden_as(user.uid).merge(
        "id" => series.id.to_s, "series" => {"name" => "New Name"}
      ))

      expect(RepecwpHanami::Repos::SeriesRepo.new.get(series.id).name).to eq("New Name")
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/series/#{series.id}")
      expect(response.flash.next[:notice]).to eq("Series was successfully updated.")
    end
  end
end
