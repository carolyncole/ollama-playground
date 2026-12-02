# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Create, :db do
  subject(:action) { described_class.new }

  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:series_repo) { RepecwpHanami::Repos::SeriesRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:series) { series_repo.create(name: "Working Papers", sectionurlid: "wp") }

  it "redirects a guest without creating anything" do
    response = action.call("paper" => {"title" => "New Paper"})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(paper_repo.all).to be_empty
  end

  it "lets any signed-in user create a paper, not just an admin" do
    params = {
      "paper" => {
        "title" => "New Paper", "author1first" => "Ada", "author1last" => "Lovelace",
        "series_id" => series.id.to_s, "suppress" => "true"
      }
    }

    response = action.call(signed_in_env(patron).merge(params))

    created = paper_repo.all.find { |p| p.title == "New Paper" }
    expect(created).not_to be_nil
    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/papers/#{created.id}")
    expect(response.flash.next[:notice]).to eq("Paper was successfully created.")
  end

  it "coerces :series_id to an Integer and :suppress to a boolean (ROM does no automatic type casting)" do
    params = {"paper" => {"title" => "New Paper", "series_id" => series.id.to_s, "suppress" => "true"}}

    action.call(signed_in_env(patron).merge(params))

    created = paper_repo.all.find { |p| p.title == "New Paper" }
    expect(created.series_id).to eq(series.id)
    expect(created.suppress).to be(true)
  end

  it "treats the hidden suppress fallback (unchecked checkbox) as false" do
    params = {"paper" => {"title" => "New Paper", "suppress" => "false"}}

    action.call(signed_in_env(patron).merge(params))

    created = paper_repo.all.find { |p| p.title == "New Paper" }
    expect(created.suppress).to be(false)
  end

  it "rejects a request missing the required :title, without creating anything" do
    response = action.call(signed_in_env(patron).merge("paper" => {"series_id" => series.id.to_s}))

    expect(response.status).to eq(422)
    expect(response.body.join).to include("Title")
    expect(paper_repo.all).to be_empty
  end

  it "rejects a non-integer :series_id instead of silently miscoercing it" do
    response = action.call(signed_in_env(patron).merge("paper" => {"title" => "New Paper", "series_id" => "not-a-number"}))

    expect(response.status).to eq(422)
    expect(paper_repo.all).to be_empty
  end
end
