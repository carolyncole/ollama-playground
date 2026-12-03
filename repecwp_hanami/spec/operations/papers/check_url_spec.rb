# frozen_string_literal: true

RSpec.describe RepecwpHanami::Operations::Papers::CheckUrl, :db do
  subject(:operation) { described_class.new }

  let(:repo) { RepecwpHanami::Repos::PaperRepo.new }

  it "succeeds with nil when the paper has no url" do
    paper = repo.create(title: "No URL")

    expect(operation.call(paper)).to be_success
  end

  it "fails when the request errors" do
    paper = repo.create(title: "Bad URL", url: "http://this-host-does-not-exist.invalid")

    expect(operation.call(paper)).to be_failure
  end
end
