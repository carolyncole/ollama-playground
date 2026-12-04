# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#create` + its
      # `paper_params` allow-list.
      class Create < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        PERMITTED = %i[
          title
          author1first author1mid author1last author1workplace
          author2first author2mid author2last author2workplace
          author3first author3mid author3last author3workplace
          author4first author4mid author4last author4workplace
          author5first author5mid author5last author5workplace
          abstract creationdate sectionurlid papernumber filefunction jel keywords
          suppress wpid series_id url
        ].freeze

        def handle(request, response)
          paper = paper_repo.create(paper_attributes(request))
          response.flash[:notice] = "Paper was successfully created."
          response.redirect_to "/papers/#{paper.id}"
        end

        private

        # The `suppress` checkbox and `series_id` select both submit plain
        # strings -- Rack has no concept of an HTML form's `type="checkbox"`
        # or `<select>`, so these need the same hand coercion Rails' strong
        # params left to ActiveRecord's column-type casting to do for free.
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
