# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `PATCH /series/:id` — ported from Rails' `SeriesController#update`.
      class Update < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # Updates the series, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   series' id, `params[:series]` holds the attributes to change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        def handle(request, response)
          id = request.params[:id].to_i
          series_repo.update(id, request.params[:series].to_h)
          response.flash[:notice] = "Series was successfully updated."
          response.redirect_to("/series/#{id}", status: 303)
        end
      end
    end
  end
end
