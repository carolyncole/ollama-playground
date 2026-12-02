# frozen_string_literal: true

RSpec.describe RepecwpHanami::Actions::OmniauthCallbacks::Failure do
  subject(:action) { described_class.new }

  it "redirects home with a flash message naming the failure reason" do
    response = action.call({"message" => "forbidden"})

    expect(response).to be_redirect
    expect(response.headers["Location"]).to eq("/")
    expect(response.flash.next[:notice]).to eq(
      'Could not authenticate you from Princeton account because "forbidden".'
    )
  end
end
