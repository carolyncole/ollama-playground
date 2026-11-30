# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Edit, :db do
  subject(:action) { described_class.new }

  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest" do
    paper = paper_repo.create(title: "A Working Paper")

    response = action.call({"id" => paper.id.to_s})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "exposes the paper being edited, and the series dropdown, to any signed-in user" do
    series_repo.create(name: "Working Papers", sectionurlid: "wp")
    paper = paper_repo.create(title: "A Working Paper")

    response = action.call(signed_in_env(patron).merge("id" => paper.id.to_s))

    expect(response.status).to eq(200)
    body = response.body.join
    expect(body).to include("Editing Paper").and include("wp")
  end

  it "raises when the paper does not exist" do
    expect { action.call(signed_in_env(patron).merge("id" => "-1")) }.to raise_error(ROM::TupleCountMismatchError)
  end
end
