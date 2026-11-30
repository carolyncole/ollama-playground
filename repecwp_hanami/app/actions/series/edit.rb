# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id/edit` — ported from Rails' `SeriesController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Series::Edit}) renders the form.
      class Edit < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # @param request [Hanami::Action::Request] `params[:id]` is the series' id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        def handle(request, response)
          response[:series] = series_repo.get(request.params[:id].to_i)
        end
      end
    end
  end
end
