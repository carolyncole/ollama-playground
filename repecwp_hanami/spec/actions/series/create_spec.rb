# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Series::Create, :db do
  subject(:action) { described_class.new }

  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:params) { {"series" => {"name" => "New Series", "handle" => "newseries", "sectionurlid" => "newseries"}} }

  it "redirects a guest without creating anything" do
    response = action.call(params)

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(series_repo.all).to be_empty
  end

  it "lets any signed-in user create a series, not just an admin" do
    response = action.call(signed_in_env(patron).merge(params))

    created = series_repo.all.find { |s| s.handle == "newseries" }
    expect(created).not_to be_nil
    expect(created.name).to eq("New Series")
    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/series/#{created.id}")
    expect(response.flash.next[:notice]).to eq("Series was successfully created.")
  end

  it "rejects a request missing the required :name, without creating anything" do
    response = action.call(signed_in_env(patron).merge("series" => {"handle" => "newseries"}))

    expect(response.status).to eq(422)
    expect(response.body.join).to include("Name")
    expect(series_repo.all).to be_empty
  end
end
