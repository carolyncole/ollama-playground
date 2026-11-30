# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `POST /series` — ported from Rails' `SeriesController#create`.
      # Requires sign-in, but not specifically an admin.
      class Create < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # Creates the series, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:series]` holds
        #   the series' attributes (`series_params`'s permitted list, ported
        #   1:1 — no `:pri_handle`/`:base_url`, the form has no fields for
        #   either)
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          series = series_repo.create(request.params[:series].to_h)
          response.flash[:notice] = "Series was successfully created."
          response.redirect_to("/series/#{series.id}")
        end
      end
    end
  end
end
