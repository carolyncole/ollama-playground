# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::Create, :db do
  subject(:action) { described_class.new }

  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:params) do
    {
      "archive" => {
        "handle" => "RePEc:new", "name" => "New Archive",
        "maintainer_email" => "new@example.org", "description" => "A new archive.",
        "url" => "https://example.org/new"
      }
    }
  end

  it "redirects a guest without creating anything" do
    response = action.call(params)

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(archive_repo.all).to be_empty
  end

  it "lets any signed-in user create an archive, not just an admin" do
    response = action.call(signed_in_env(patron).merge(params))

    created = archive_repo.all.find { |a| a.handle == "RePEc:new" }
    expect(created).not_to be_nil
    expect(created.name).to eq("New Archive")
    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/archives/#{created.id}")
  end

  it "sets a flash notice" do
    response = action.call(signed_in_env(patron).merge(params))

    expect(response.flash.next[:notice]).to eq("Archive was successfully created.")
  end

  it "rejects a request missing the required :name, without creating anything" do
    response = action.call(signed_in_env(patron).merge("archive" => {"handle" => "RePEc:new"}))

    expect(response.status).to eq(422)
    expect(response.body.join).to include("Name")
    expect(archive_repo.all).to be_empty
  end

  it "rejects a request missing the :archive wrapper entirely, without creating anything" do
    response = action.call(signed_in_env(patron))

    expect(response.status).to eq(422)
    expect(archive_repo.all).to be_empty
  end
end
