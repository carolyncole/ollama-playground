# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::Edit, :db do
  subject(:action) { described_class.new }

  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest" do
    archive = archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

    response = action.call({"id" => archive.id.to_s})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "exposes the archive being edited to any signed-in user -- the request isn't blocked, only the form" do
    archive = archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

    response = action.call(signed_in_env(patron).merge("id" => archive.id.to_s))

    expect(response.status).to eq(200)
    expect(response.body.join).to include("Editing Archive")
  end

  it "raises when the archive does not exist" do
    expect { action.call(signed_in_env(patron).merge("id" => "-1")) }.to raise_error(ROM::TupleCountMismatchError)
  end
end
