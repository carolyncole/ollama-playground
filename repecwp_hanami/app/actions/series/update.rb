# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # Ported from the Rails `SeriesController#update` + its
      # `series_params` allow-list.
      class Update < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        PERMITTED = %i[
          name provider_name provider_homepage provider_institution maintainer_name
          maintainer_email series_type handle sectionurlid
        ].freeze

        def handle(request, response)
          id = request.params[:id].to_i
          series_repo.update(id, permit(request.params[:series], *PERMITTED))
          response.flash[:notice] = "Series was successfully updated."
          response.redirect_to "/series/#{id}"
        end
      end
    end
  end
end
