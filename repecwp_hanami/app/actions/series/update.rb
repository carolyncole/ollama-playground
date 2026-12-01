# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `PATCH /series/:id` — updates the series at `params[:id]` from `params[:series]` and
      # redirects to it. Any signed-in user; redirects guests to the homepage without updating
      # anything.
      class Update < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          series = series_repo.update(request.params[:id].to_i, request.params[:series])
          response.flash[:notice] = "Series was successfully updated."
          response.redirect_to(routes.path(:series, id: series.id))
        end
      end
    end
  end
end
