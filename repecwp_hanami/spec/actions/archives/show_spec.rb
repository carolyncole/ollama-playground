# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::Archives::Show, :db do
  subject(:action) { described_class.new }

  let(:archive_repo) { RepecwpHanami::Repos::ArchiveRepo.new }

  it "exposes the requested archive to a guest" do
    archive = archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

    response = action.call({"id" => archive.id.to_s})

    expect(response.status).to eq(200)
    expect(response.body.join).to include("Princeton Economics").and include("RePEc:pu")
  end

  it "raises when the archive does not exist" do
    expect { action.call({"id" => "-1"}) }.to raise_error(ROM::TupleCountMismatchError)
  end

  it "rejects a non-integer :id with 422, instead of crashing" do
    response = action.call({"id" => "not-a-number"})

    expect(response.status).to eq(422)
  end

  describe "the JSON format (Accept: application/json)" do
    it "serializes the requested archive straight from its struct, with no HTML/layout involved" do
      archive = archive_repo.create(name: "Princeton Economics", handle: "RePEc:pu")

      response = action.call({"id" => archive.id.to_s, "HTTP_ACCEPT" => "application/json"})

      expect(response.status).to eq(200)
      expect(response.headers["Content-Type"]).to eq("application/json; charset=utf-8")
      body = JSON.parse(response.body.join)
      expect(body).to include("id" => archive.id, "name" => "Princeton Economics", "handle" => "RePEc:pu")
    end
  end
end
