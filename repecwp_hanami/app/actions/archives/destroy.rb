# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `DELETE /archives/:id` — ported from Rails' `ArchivesController#destroy`.
      # Requires sign-in, though no Archives view links to it.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:id).filled(:integer)
        end

        # Deletes the archive, then redirects to the index.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   archive's id (already coerced to an `Integer`)
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          archive_repo.delete(request.params[:id])
          response.flash[:notice] = "Archive was successfully destroyed."
          response.redirect_to("/archives", status: 303)
        end
      end
    end
  end
end
