# frozen_string_literal: true

# Ported from repecwp's spec/requests/archives_spec.rb.
RSpec.describe "Archives", type: :request do
  describe "GET /archives" do
    it "works! (now write some real specs)" do
      get "/archives"

      expect(last_response.status).to be(200)
    end
  end
end
