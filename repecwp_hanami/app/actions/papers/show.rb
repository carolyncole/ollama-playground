# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/:id` — ported from Rails' `PapersController#show`.
      # Public — `show` is the one papers action in the Rails
      # `skip_before_action :authenticate_user!` list.
      class Show < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        # @param request [Hanami::Action::Request] `params[:id]` is the paper's id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        def handle(request, response)
          response[:paper] = paper_repo.get(request.params[:id].to_i)
          response[:notice] = request.flash[:notice]
        end
      end
    end
  end
end
