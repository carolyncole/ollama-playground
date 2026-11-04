# frozen_string_literal: true

# Ported from repecwp's spec/requests/health_monitor_spec.rb. Rails mounted
# the `health-monitor-rails` engine for this; Hanami has no equivalent gem,
# so this needs a plain health-check action once routes exist.
RSpec.describe "health monitor", type: :request do
  describe "GET /health.json" do
    it "returns 200" do
      pending "needs config/routes.rb + a health-check action (no Hanami equivalent of health-monitor-rails)"

      get "/health.json"

      expect(last_response.status).to be(200)
      expect(last_response.body).to include("OK")
    end
  end
end
