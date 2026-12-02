# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `PATCH /archives/:id` — ported from Rails' `ArchivesController#update`.
      class Update < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        # Unlike {Create}, no field here is `required` beyond the `:id`
        # route param and the `:archive` wrapper itself being present —
        # this is a partial update (only the submitted keys get changed;
        # see {ArchiveRepo#update}), so a request touching just one field
        # (e.g. `{archive: {name: "Renamed"}}`, with no `:handle`) is
        # legitimate and must still pass.
        params do
          required(:id).filled(:integer)
          required(:archive).hash do
            optional(:handle).maybe(:string)
            optional(:name).maybe(:string)
            optional(:maintainer_email).maybe(:string)
            optional(:description).maybe(:string)
            optional(:url).maybe(:string)
          end
        end

        # Updates the archive, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   archive's id (already coerced to an `Integer` by the `params`
        #   contract above), `params[:archive]` holds the attributes to
        #   change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        def handle(request, response)
          id = request.params[:id]
          archive_repo.update(id, request.params[:archive])
          response.flash[:notice] = "Archive was successfully updated."
          response.redirect_to("/archives/#{id}", status: 303)
        end
      end
    end
  end
end
