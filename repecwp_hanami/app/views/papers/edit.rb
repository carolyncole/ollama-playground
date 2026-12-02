# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Presenter for the edit-paper form page. Ported from repecwp's
      # app/views/papers/edit.html.erb. Fetches both the paper (keyed off
      # the `:id` route param) and the Series dropdown's options directly.
      class Edit < RepecwpHanami::View
        include Deps["repos.paper_repo", "repos.series_repo"]

        # @param id [String] the paper's id, from the `:id` route param
        # @return [Structs::Paper]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        expose(:paper) { |id:| paper_repo.get(id.to_i) }

        # @return [Array<Structs::Series>]
        expose(:all_series) { series_repo.all }

        # See {New} re: these three — always `"patch"` here, since a paper
        # reaching this view is by definition persisted.
        #
        # @return ["patch"]
        expose(:form_method) { "patch" }

        # @return [String]
        expose(:form_action) { |paper| "/papers/#{paper.id}" }

        # @return [String]
        expose(:submit_label) { "Update Paper" }
      end
    end
  end
end
