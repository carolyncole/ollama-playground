# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `DELETE /papers/:id` — deletes the paper at `params[:id]` and redirects to the index.
      # Any signed-in user; redirects guests to the homepage without deleting anything.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          paper_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Paper was successfully destroyed."
          response.redirect_to(routes.path(:papers))
        end
      end
    end
  end
end
