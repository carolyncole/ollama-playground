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

        # One entry per author slot (1..5). See {New}.
        #
        # @return [Array<Hash>]
        expose :author_fields do |paper|
          (1..5).map do |n|
            {
              n:,
              first: paper.public_send(:"author#{n}first"),
              mid: paper.public_send(:"author#{n}mid"),
              last: paper.public_send(:"author#{n}last"),
              workplace: paper.public_send(:"author#{n}workplace")
            }
          end
        end

        # See {Archives::New} re: these three — always `true`/the update
        # path here, since a paper reaching this view is by definition
        # persisted.
        #
        # @return [Boolean]
        expose(:"persisted?") { true }

        # @return [String]
        expose(:form_action) { |paper| "/papers/#{paper.id}" }

        # @return [String]
        expose(:submit_label) { "Update Paper" }
      end
    end
  end
end
