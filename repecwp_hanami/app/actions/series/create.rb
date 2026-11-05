# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # POST /series -- any signed-in user, not specifically an admin.
      class Create < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          series = Repos::SeriesRepo.new.create(series_attributes(request))
          response.flash[:notice] = "Series was successfully created."
          response.redirect_to("/series/#{series.id}")
        end

        private

        # pri_handle/base_url are deliberately excluded -- Rails'
        # `series_params` never permitted either, so its form has no fields
        # for them (see app/templates/series/_form.html.erb).
        #
        # @param request [Hanami::Action::Request]
        # @return [Hash] permitted `series` attributes
        def series_attributes(request)
          request.params[:series].to_h.slice(
            :name, :provider_name, :provider_homepage, :provider_institution,
            :maintainer_name, :maintainer_email, :series_type, :handle, :sectionurlid
          )
        end
      end
    end
  end
end
