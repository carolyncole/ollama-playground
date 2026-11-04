# frozen_string_literal: true

# Ported from repecwp's spec/requests/archives_spec.rb.
RSpec.describe "Archives", type: :request do
  describe "GET /archives" do
    it "works! (now write some real specs)" do
      pending "needs config/routes.rb + app/actions/archives/index.rb + app/views/archives/index.rb"

      get "/archives"

      expect(last_response.status).to be(200)
    end
  end
end
