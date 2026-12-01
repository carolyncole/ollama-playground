# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `POST /archives` — creates an archive from `params[:archive]` and redirects to it.
      # Any signed-in user (not just an admin); redirects guests to the homepage without
      # creating anything. The `Archive` model has no validations, so this never fails.
      class Create < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          archive = archive_repo.create(request.params[:archive])
          response.flash[:notice] = "Archive was successfully created."
          response.redirect_to(routes.path(:archive, id: archive.id))
        end
      end
    end
  end
end
