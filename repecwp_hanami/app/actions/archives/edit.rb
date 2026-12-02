# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id/edit` — ported from Rails' `ArchivesController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Archives::Edit}) renders the
      # form. That view fetches the archive itself, off the `:id` route
      # param Hanami's auto-render passes through.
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
