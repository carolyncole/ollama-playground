# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `PATCH /series/:id` — ported from Rails' `SeriesController#update`.
      class Update < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # A partial update, same as {Archives::Update} -- nothing beyond
        # `:id` and the `:series` wrapper itself is `required`.
        params do
          required(:id).filled(:integer)
          required(:series).hash do
            optional(:name).maybe(:string)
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

        # Updates the series, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   series' id, `params[:series]` holds the attributes to change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        def handle(request, response)
          id = request.params[:id]
          series_repo.update(id, request.params[:series])
          response.flash[:notice] = "Series was successfully updated."
          response.redirect_to("/series/#{id}", status: 303)
        end
      end
    end
  end
end
