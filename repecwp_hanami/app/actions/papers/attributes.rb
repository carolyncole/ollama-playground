# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Shared param allowlist for Create/Update, mirroring
      # `PapersController#paper_params` from `../repecwp`.
      module Attributes
        # The permitted `paper` form fields.
        #
        # @api private
        FIELDS = %i[
          title
          author1first author1mid author1last author1workplace
          author2first author2mid author2last author2workplace
          author3first author3mid author3last author3workplace
          author4first author4mid author4last author4workplace
          author5first author5mid author5last author5workplace
          abstract creationdate sectionurlid papernumber filefunction
          jel keywords suppress wpid series_id url
        ].freeze

        private

        # @param request [Hanami::Action::Request]
        # @return [Hash] permitted `paper` attributes, with `suppress`
        #   coerced from the form's "0"/"1" strings to a real boolean and
        #   `series_id` from a string to an integer (or dropped if blank)
        def paper_attributes(request)
          attrs = request.params[:paper].to_h.slice(*FIELDS)
          attrs[:suppress] = attrs[:suppress] == "1" if attrs.key?(:suppress)
          attrs[:series_id] = attrs[:series_id].to_s.empty? ? nil : attrs[:series_id].to_i
          attrs
        end
      end
    end
  end
end
