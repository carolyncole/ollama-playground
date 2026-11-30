# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::New, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest to the homepage" do
    response = action.call({})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "renders the form, with the series dropdown populated, for any signed-in user" do
    series_repo.create(name: "Working Papers", sectionurlid: "wp")

    response = action.call(signed_in_env(patron))

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include('name="paper[title]"').and include("Create Paper").and include("wp")
  end
end
