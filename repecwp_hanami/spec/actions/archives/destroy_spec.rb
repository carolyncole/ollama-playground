# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::Destroy, :db do
  subject(:action) { described_class.new }

  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:archive) { archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu") }

  it "redirects a guest without deleting" do
    response = action.call("id" => archive.id.to_s)

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(archive_repo.all).not_to be_empty
  end

  it "lets any signed-in user destroy the archive, not just an admin" do
    response = action.call(signed_in_env(patron).merge("id" => archive.id.to_s))

    expect(archive_repo.all).to be_empty
    expect(response).to be_redirect
    expect(response.status).to eq(303)
    expect(response.headers["Location"]).to eq("/archives")
    expect(response.flash.next[:notice]).to eq("Archive was successfully destroyed.")
  end
end
