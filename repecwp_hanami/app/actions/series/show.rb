# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id` — ported from Rails' `SeriesController#show`.
      # Public. HTML: a no-op -- the view ({Views::Series::Show}) fetches
      # the series itself, off the `:id` route param. JSON: handled
      # directly here, same pattern as {Archives::Show}.
      class Show < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        config.formats.register(:json, "application/json")
        config.formats.accept :html, :json

        # @see RepecwpHanami::Action#reject_invalid_params
        # @see Archives::Show
        params do
          required(:id).filled(:integer)
        end

        # @see Archives::Show#handle
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          return unless response.format == :json

          response.body = series_repo.get(request.params[:id]).to_h.to_json
        end
      end
    end
  end
end
