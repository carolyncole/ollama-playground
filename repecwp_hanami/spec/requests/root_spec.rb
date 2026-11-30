# frozen_string_literal: true

RSpec.describe "Root", type: :request, db: true do
  it "routes to series#index, same as Rails' `root 'series#index'`" do
    get "/"

    expect(last_response.status).to eq(200)
    expect(last_response.body).to include("Series Listings")
  end
end
