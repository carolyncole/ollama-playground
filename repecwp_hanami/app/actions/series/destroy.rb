# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `DELETE /series/:id` — deletes the series at `params[:id]` and redirects to the index.
      # Any signed-in user; redirects guests to the homepage without deleting anything.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          series_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Series was successfully destroyed."
          response.redirect_to(routes.path(:series_index))
        end
      end
    end
  end
end
