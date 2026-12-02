# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id` — ported from Rails' `SeriesController#show`.
      # Public. No-op otherwise: the view ({Views::Series::Show}) fetches
      # the series itself, off the `:id` route param.
      class Show < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
