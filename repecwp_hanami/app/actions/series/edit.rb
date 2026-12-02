# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id/edit` — ported from Rails' `SeriesController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Series::Edit}) renders the form.
      # That view fetches the series itself, off the `:id` route param.
      class Edit < RepecwpHanami::Action
        before :require_authentication

        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:id).filled(:integer)
        end

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
