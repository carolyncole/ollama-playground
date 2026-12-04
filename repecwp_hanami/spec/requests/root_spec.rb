# frozen_string_literal: true

RSpec.describe "Root", type: :request do
  it "renders the series index, same as the Rails app's `root \"series#index\"`" do
    get "/"

    expect(last_response.status).to be(200)
    expect(last_response.body).to include("Series Listings")
  end
end
