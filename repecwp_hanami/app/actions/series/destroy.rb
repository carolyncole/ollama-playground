# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `DELETE /series/:id` — ported from Rails' `SeriesController#destroy`.
      # Requires sign-in, though no Series view links to it.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # Deletes the series, then redirects to the index.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the series' id
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          series_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Series was successfully destroyed."
          response.redirect_to("/series", status: 303)
        end
      end
    end
  end
end
