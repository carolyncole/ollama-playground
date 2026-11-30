# frozen_string_literal: true

RSpec.describe RepecwpHanami::Structs::Archive, :db do
  subject(:archive) do
    RepecwpHanami::Repos::ArchiveRepo.new.create(name: "RePEc", handle: "RePEc:pri")
  end

  it "exposes the persisted attributes as readers" do
    expect(archive.id).to be_a(Integer)
    expect(archive.name).to eq("RePEc")
    expect(archive.handle).to eq("RePEc:pri")
    expect(archive.created_at).to be_a(Time)
    expect(archive.updated_at).to be_a(Time)
  end

  it "is immutable — there are no attribute writers" do
    expect(archive).not_to respond_to(:name=)
    expect(archive).not_to respond_to(:handle=)
  end
end
