# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Series::Edit, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }

  it "redirects a guest" do
    series = series_repo.create(name: "Working Papers")

    response = action.call({"id" => series.id.to_s})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
  end

  it "exposes the series being edited to any signed-in user -- the request isn't blocked, only the form" do
    series = series_repo.create(name: "Working Papers")

    response = action.call(signed_in_env(patron).merge("id" => series.id.to_s))

    expect(response.status).to eq(200)
    expect(response.body.join).to include("Editing Series")
  end

  it "raises when the series does not exist" do
    expect { action.call(signed_in_env(patron).merge("id" => "-1")) }.to raise_error(ROM::TupleCountMismatchError)
  end
end
