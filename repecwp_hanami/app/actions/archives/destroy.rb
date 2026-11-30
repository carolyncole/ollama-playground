# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `DELETE /archives/:id` — ported from Rails' `ArchivesController#destroy`.
      # Requires sign-in, though no Archives view links to it.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # Deletes the archive, then redirects to the index.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the archive's id
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          archive_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Archive was successfully destroyed."
          response.redirect_to("/archives", status: 303)
        end
      end
    end
  end
end
