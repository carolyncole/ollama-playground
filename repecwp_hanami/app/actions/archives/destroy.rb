# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `DELETE /archives/:id` — deletes the archive at `params[:id]` and redirects to the
      # index. Any signed-in user; redirects guests to the homepage without deleting anything.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          archive_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Archive was successfully destroyed."
          response.redirect_to(routes.path(:archives))
        end
      end
    end
  end
end
