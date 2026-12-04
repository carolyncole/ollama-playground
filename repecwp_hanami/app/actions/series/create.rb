# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # Ported from the Rails `SeriesController#create` + its
      # `series_params` allow-list. `pri_handle`/`base_url` aren't
      # permitted here, same as Rails -- the form has no fields for them.
      class Create < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        PERMITTED = %i[
          name provider_name provider_homepage provider_institution maintainer_name
          maintainer_email series_type handle sectionurlid
        ].freeze

        def handle(request, response)
          series = series_repo.create(permit(request.params[:series], *PERMITTED))
          response.flash[:notice] = "Series was successfully created."
          response.redirect_to "/series/#{series.id}"
        end
      end
    end
  end
end
