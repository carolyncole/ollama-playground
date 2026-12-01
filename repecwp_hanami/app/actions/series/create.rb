# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `POST /series` — creates a series from `params[:series]` and redirects to it. Any
      # signed-in user (not just an admin); redirects guests to the homepage without creating
      # anything. The `Series` model has no validations, so this never fails. Note that
      # `pri_handle`/`base_url` aren't permitted here (the form has no fields for them),
      # matching the Rails controller's `series_params`.
      class Create < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          series = series_repo.create(request.params[:series])
          response.flash[:notice] = "Series was successfully created."
          response.redirect_to(routes.path(:series, id: series.id))
        end
      end
    end
  end
end
