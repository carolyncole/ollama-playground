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

        # `:handle`/`:name` are an archive's identity (its RePEc handle and
        # display name) and so are required; everything else is optional,
        # matching the DB (nothing beyond `created_at`/`updated_at` is
        # `NOT NULL`). Replaces the unvalidated `request.params[:archive].
        # to_h` this action used to pass straight to the repo — an invalid
        # payload (missing `:archive`, or a missing/blank `:handle`/`:name`)
        # is now rejected by {RepecwpHanami::Action#reject_invalid_params}
        # before `handle` ever runs, instead of silently inserting blanks.
        params do
          required(:archive).hash do
            required(:handle).filled(:string)
            required(:name).filled(:string)
            optional(:maintainer_email).maybe(:string)
            optional(:description).maybe(:string)
            optional(:url).maybe(:string)
          end
        end

        # Creates the archive, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:archive]` holds
        #   the already-validated `:handle`/`:name`/`:maintainer_email`/
        #   `:description`/`:url`
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          archive = archive_repo.create(request.params[:archive])
          response.flash[:notice] = "Archive was successfully created."
          response.redirect_to("/archives/#{archive.id}")
        end
      end
    end
  end
end
