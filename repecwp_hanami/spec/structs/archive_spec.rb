# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Archive, :db do
  let(:repo) { RepecwpHanami::Repos::ArchiveRepo.new }

  it "exposes the archive's own attributes" do
    archive = repo.create(handle: "RePEc:example", name: "Example Archive", url: "https://example.org")

    expect(archive).to have_attributes(
      handle: "RePEc:example",
      name: "Example Archive",
      url: "https://example.org"
    )
  end
end
