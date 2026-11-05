# frozen_string_literal: true

require "json"

module RepecwpHanami
  module Actions
    # A minimal stand-in for `health-monitor-rails` (`../repecwp`'s
    # `config/initializers/health_monitor.rb`, mounted at `/` in
    # `config/routes.rb`), which has no Hanami equivalent gem.
    module Health
      # GET /health.json -- no database/dependency checks, unlike the Rails
      # gem's real health checks; just enough to prove the app is up (see
      # spec/requests/health_monitor_spec.rb).
      class Show < RepecwpHanami::Action
        # @return [void]
        def handle(_request, response)
          response.format = :json
          response.body = {status: "OK"}.to_json
        end
      end
    end
  end
end
