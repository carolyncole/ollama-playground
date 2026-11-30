# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Index, :db do
  subject(:action) { described_class.new }

  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest -- unlike archives/series, index is not public" do
    response = action.call({})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "exposes every paper, with Edit/Destroy links, to any signed-in user -- not admin-gated" do
    paper_repo.create(title: "A Working Paper")

    response = action.call(signed_in_env(patron))

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("A Working Paper").and include("Edit").and include("Destroy")
  end
end
