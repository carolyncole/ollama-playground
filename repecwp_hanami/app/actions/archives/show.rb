# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id` — ported from Rails' `ArchivesController#show`.
      # Public — `authenticate_user!` was skipped for this action in Rails.
      class Show < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        # @param request [Hanami::Action::Request] `params[:id]` is the archive's id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        def handle(request, response)
          response[:archive] = archive_repo.get(request.params[:id].to_i)
          response[:notice] = request.flash[:notice]
        end
      end
    end
  end
end
