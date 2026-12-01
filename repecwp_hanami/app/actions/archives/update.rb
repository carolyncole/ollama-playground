# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `PATCH /archives/:id` — updates the archive at `params[:id]` from `params[:archive]`
      # and redirects to it. Any signed-in user; redirects guests to the homepage without
      # updating anything.
      class Update < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          archive = archive_repo.update(request.params[:id].to_i, request.params[:archive])
          response.flash[:notice] = "Archive was successfully updated."
          response.redirect_to(routes.path(:archive, id: archive.id))
        end
      end
    end
  end
end
