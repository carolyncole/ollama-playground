# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Papers::Update, :db do
  subject(:action) { described_class.new }

  let(:paper_repo) { RepecwpHanami::Repos::PaperRepo.new }
  let(:patron) { RepecwpHanami::Repos::UserRepo.new.create(provider: "entra_id", uid: "patron", role: nil) }
  let(:paper) { paper_repo.create(title: "A Working Paper") }

  it "redirects a guest without updating" do
    response = action.call("id" => paper.id.to_s, "paper" => {"title" => "Renamed"})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(paper_repo.get(paper.id).title).to eq("A Working Paper")
  end

  it "lets any signed-in user update the paper, not just an admin" do
    response = action.call(signed_in_env(patron).merge("id" => paper.id.to_s, "paper" => {"title" => "Renamed"}))

    expect(paper_repo.get(paper.id).title).to eq("Renamed")
    expect(response).to be_redirect
    expect(response.status).to eq(303)
    expect(response.headers["Location"]).to eq("/papers/#{paper.id}")
    expect(response.flash.next[:notice]).to eq("Paper was successfully updated.")
  end
end
