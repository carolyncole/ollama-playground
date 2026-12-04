# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#update` + its
      # `paper_params` allow-list.
      class Update < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        PERMITTED = RepecwpHanami::Actions::Papers::Create::PERMITTED

        def handle(request, response)
          id = request.params[:id].to_i
          paper_repo.update(id, paper_attributes(request))
          response.flash[:notice] = "Paper was successfully updated."
          response.redirect_to "/papers/#{id}"
        end

        private

        def paper_attributes(request)
          attrs = permit(request.params[:paper], *PERMITTED)
          attrs[:suppress] = attrs[:suppress] == "1" if attrs.key?(:suppress)
          attrs[:series_id] = attrs[:series_id].to_i if attrs[:series_id]
          attrs
        end
      end
    end
  end
end
