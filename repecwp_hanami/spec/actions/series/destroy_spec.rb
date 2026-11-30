# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Series::Destroy, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:series) { series_repo.create(name: "Working Papers") }

  it "redirects a guest without deleting" do
    response = action.call("id" => series.id.to_s)

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(series_repo.all).not_to be_empty
  end

  it "lets any signed-in user destroy the series, not just an admin" do
    response = action.call(signed_in_env(patron).merge("id" => series.id.to_s))

    expect(series_repo.all).to be_empty
    expect(response).to be_redirect
    expect(response.status).to eq(303)
    expect(response.headers["Location"]).to eq("/series")
    expect(response.flash.next[:notice]).to eq("Series was successfully destroyed.")
  end
end
