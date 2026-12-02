# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Presenter for the edit-series form page. Ported from repecwp's
      # app/views/series/edit.html.erb. See {Show} re: fetching the
      # series directly off the `:id` route param.
      class Edit < RepecwpHanami::View
        include Deps["repos.series_repo"]

        # @param id [String] the series' id, from the `:id` route param
        # @return [Structs::Series]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        expose(:series) { |id:| series_repo.get(id.to_i) }

        # See {Archives::Edit} re: these three — always `true`/the update
        # path here, since a series reaching this view is by definition
        # persisted.
        #
        # @return [Boolean]
        expose(:"persisted?") { true }

        # @return [String]
        expose(:form_action) { |series| "/series/#{series.id}" }

        # @return [String]
        expose(:submit_label) { "Update Series" }
      end
    end
  end
end
