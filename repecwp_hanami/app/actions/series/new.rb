# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/new` — ported from Rails' `SeriesController#new`.
      # Requires sign-in — the paired view ({Views::Series::New}) supplies
      # its own blank series.
      class New < RepecwpHanami::Action
        before :require_authentication

        # No-op — the paired view supplies its own blank series.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
