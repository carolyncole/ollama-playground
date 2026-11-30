# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id/edit` — ported from Rails' `ArchivesController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Archives::Edit}) renders the form.
      class Edit < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # @param request [Hanami::Action::Request] `params[:id]` is the archive's id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        def handle(request, response)
          response[:archive] = archive_repo.get(request.params[:id].to_i)
        end
      end
    end
  end
end
