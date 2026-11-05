# frozen_string_literal: true

# Ported from repecwp's spec/requests/health_monitor_spec.rb. Rails mounted
# the `health-monitor-rails` engine for this; Hanami has no equivalent gem,
# so this is a hand-written minimal stand-in (see app/actions/health/show.rb).
RSpec.describe "health monitor", type: :request do
  describe "GET /health.json" do
    it "returns 200" do
      get "/health.json"

      expect(last_response.status).to be(200)
      expect(last_response.body).to include("OK")
    end
  end
end
