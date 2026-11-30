# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::New, :db do
  subject(:action) { described_class.new }

  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest to the homepage" do
    response = action.call({})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "renders the form for any signed-in user, not just an admin" do
    response = action.call(signed_in_env(patron))

    expect(response.status).to eq(200)
    expect(response.body.join).to include('name="archive[handle]"').and include("Create Archive")
  end
end
