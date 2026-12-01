# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `PATCH /papers/:id` — updates the paper at `params[:id]` from `params[:paper]` and
      # redirects to it. Any signed-in user; redirects guests to the homepage without updating
      # anything.
      class Update < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          paper = paper_repo.update(request.params[:id].to_i, request.params[:paper])
          response.flash[:notice] = "Paper was successfully updated."
          response.redirect_to(routes.path(:paper, id: paper.id))
        end
      end
    end
  end
end
