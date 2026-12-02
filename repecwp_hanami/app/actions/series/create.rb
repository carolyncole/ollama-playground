# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `POST /series` — ported from Rails' `SeriesController#create`.
      # Requires sign-in, but not specifically an admin.
      class Create < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # Only `:name` is required (a series' identity) -- everything
        # else is optional, matching the DB (nothing beyond
        # `created_at`/`updated_at` is `NOT NULL`). No `:pri_handle`/
        # `:base_url` here, same as `series_params`'s permitted list in
        # the original Rails controller -- the form has no fields for
        # either.
        #
        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:series).hash do
            required(:name).filled(:string)
            optional(:provider_name).maybe(:string)
            optional(:provider_homepage).maybe(:string)
            optional(:provider_institution).maybe(:string)
            optional(:maintainer_name).maybe(:string)
            optional(:maintainer_email).maybe(:string)
            optional(:series_type).maybe(:string)
            optional(:handle).maybe(:string)
            optional(:sectionurlid).maybe(:string)
          end
        end

        # Creates the series, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:series]` holds
        #   the series' already-validated attributes
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          series = series_repo.create(request.params[:series])
          response.flash[:notice] = "Series was successfully created."
          response.redirect_to("/series/#{series.id}")
        end
      end
    end
  end
end
