# frozen_string_literal: true

# Ported from repecwp's spec/requests/series_spec.rb.
RSpec.describe "Series", type: :request do
  describe "GET /series" do
    it "works! (now write some real specs)" do
      pending "needs config/routes.rb + app/actions/series/index.rb + app/views/series/index.rb"

      get "/series"

      expect(last_response.status).to be(200)
    end
  end
end
