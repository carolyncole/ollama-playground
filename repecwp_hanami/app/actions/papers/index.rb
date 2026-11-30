# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Paper` resource, one per Rails controller action.
    module Papers
      # `GET /papers` — ported from Rails' `PapersController#index`.
      # Requires sign-in (unlike archives/series, `index` is NOT in the
      # `skip_before_action :authenticate_user!` list).
      class Index < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          response[:papers] = paper_repo.all
          response[:notice] = request.flash[:notice]
        end
      end
    end
  end
end
