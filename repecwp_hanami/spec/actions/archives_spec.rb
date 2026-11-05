# frozen_string_literal: true

# Unit specs for app/actions/archives/*.rb, one example group per action
# class, calling each directly rather than through the router (see the
# skill's testing note on `SomeAction.new.call(env_hash)`). Request-level
# behavior (the real Rack middleware stack, routing) is covered instead by
# spec/requests/archives_spec.rb and spec/system/archives_spec.rb.
RSpec.describe "Actions::Archives", :db do
  describe "index" do
    it "is public and exposes every archive" do
      Factory[:archive, name: "Archive One"]
      Factory[:archive, name: "Archive Two"]

      response = RepecwpHanami::Actions::Archives::Index.new.call({})

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Archive One").and include("Archive Two")
    end
  end

  describe "show" do
    it "is public and exposes the requested archive" do
      archive = Factory[:archive, name: "Solo Archive"]

      response = RepecwpHanami::Actions::Archives::Show.new.call("id" => archive.id.to_s)

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Solo Archive")
    end
  end

  describe "new" do
    it "redirects a guest instead of rendering the form" do
      response = RepecwpHanami::Actions::Archives::New.new.call({})

      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/")
    end

    it "renders an empty form for a signed-in user" do
      user = Factory[:user]

      response = RepecwpHanami::Actions::Archives::New.new.call(warden_as(user.uid))

      expect(response.status).to eq(200)
      expect(response.body.join).to include('name="archive[handle]"')
    end
  end

  describe "create" do
    it "redirects a guest instead of creating anything" do
      response = RepecwpHanami::Actions::Archives::Create.new.call(
        "archive" => {"name" => "Nope", "handle" => "RePEc:nope"}
      )

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::ArchiveRepo.new.all).to be_empty
    end

    it "creates the archive and redirects to it, for a signed-in user" do
      user = Factory[:user]

      response = RepecwpHanami::Actions::Archives::Create.new.call(warden_as(user.uid).merge(
        "archive" => {
          "handle" => "RePEc:test", "name" => "New Archive",
          "maintainer_email" => "archivist@example.org", "description" => "A new archive",
          "url" => "https://example.org"
        }
      ))

      archive = RepecwpHanami::Repos::ArchiveRepo.new.all.first
      expect(archive).to have_attributes(handle: "RePEc:test", name: "New Archive")
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/archives/#{archive.id}")
      expect(response.flash.next[:notice]).to eq("Archive was successfully created.")
    end
  end

  describe "edit" do
    it "redirects a guest instead of rendering the form" do
      archive = Factory[:archive]

      response = RepecwpHanami::Actions::Archives::Edit.new.call("id" => archive.id.to_s)

      expect(response.status).to eq(302)
    end

    it "exposes the archive to a signed-in admin (the template only renders the form for one)" do
      user = Factory[:user, role: "admin"]
      archive = Factory[:archive, name: "Editable Archive"]

      response = RepecwpHanami::Actions::Archives::Edit.new.call(warden_as(user.uid).merge("id" => archive.id.to_s))

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Editable Archive")
    end
  end

  describe "update" do
    it "redirects a guest instead of updating anything" do
      archive = Factory[:archive, name: "Untouched"]

      response = RepecwpHanami::Actions::Archives::Update.new.call(
        "id" => archive.id.to_s, "archive" => {"name" => "Changed"}
      )

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::ArchiveRepo.new.get(archive.id).name).to eq("Untouched")
    end

    it "updates the archive and redirects to it, for a signed-in user" do
      user = Factory[:user]
      archive = Factory[:archive, name: "Old Name"]

      response = RepecwpHanami::Actions::Archives::Update.new.call(warden_as(user.uid).merge(
        "id" => archive.id.to_s, "archive" => {"name" => "New Name"}
      ))

      expect(RepecwpHanami::Repos::ArchiveRepo.new.get(archive.id).name).to eq("New Name")
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/archives/#{archive.id}")
      expect(response.flash.next[:notice]).to eq("Archive was successfully updated.")
    end
  end
end
