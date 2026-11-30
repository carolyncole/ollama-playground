# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `PATCH /archives/:id` — ported from Rails' `ArchivesController#update`.
      class Update < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # Updates the archive, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   archive's id, `params[:archive]` holds the attributes to change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        def handle(request, response)
          id = request.params[:id].to_i
          archive_repo.update(id, request.params[:archive].to_h)
          response.flash[:notice] = "Archive was successfully updated."
          response.redirect_to("/archives/#{id}", status: 303)
        end
      end
    end
  end
end
