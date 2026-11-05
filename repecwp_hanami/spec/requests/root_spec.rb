# frozen_string_literal: true

# Ported from repecwp's `root 'series#index'` (config/routes.rb). Replaces
# the default `hanami new` placeholder spec (which asserted 404, back when
# config/routes.rb had no routes at all -- see git history).
RSpec.describe "Root", type: :request do
  it "renders the series index, like Rails' root 'series#index'" do
    get "/"

    expect(last_response.status).to be(200)
    expect(last_response.body).to include("Series Listings")
  end
end
