# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `POST /archives` — ported from Rails' `ArchivesController#create`.
      # Requires sign-in, but not specifically an admin — `@current_user&.
      # admin?` in the Rails views only toggles whether links/forms render.
      class Create < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # Creates the archive, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:archive]` holds
        #   `:handle`/`:name`/`:maintainer_email`/`:description`/`:url`
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          archive = archive_repo.create(request.params[:archive].to_h)
          response.flash[:notice] = "Archive was successfully created."
          response.redirect_to("/archives/#{archive.id}")
        end
      end
    end
  end
end
