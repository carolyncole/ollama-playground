# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Presenter for the new-paper form page. Ported from repecwp's
      # app/views/papers/new.html.erb (`@paper = Paper.new`).
      #
      # There's no Hanami equivalent of an unsaved `ActiveRecord` instance —
      # {RepecwpHanami::Structs::Paper} is immutable and backed by a real
      # row, so it can't represent a blank, not-yet-persisted paper. A
      # plain `Struct` with the same readers the `_form` partial needs
      # (all nil) stands in instead.
      #
      # `all_series` (the Series dropdown) is fetched directly here, same
      # as {RepecwpHanami::Views::Papers::Edit}.
      class New < RepecwpHanami::View
        include Deps["repos.series_repo"]

        # Stand-in for an unsaved paper — same reader interface as
        # {RepecwpHanami::Structs::Paper}, all nil.
        BLANK_PAPER = Struct.new(
          :id, :title,
          :author1first, :author1mid, :author1last, :author1workplace,
          :author2first, :author2mid, :author2last, :author2workplace,
          :author3first, :author3mid, :author3last, :author3workplace,
          :author4first, :author4mid, :author4last, :author4workplace,
          :author5first, :author5mid, :author5last, :author5workplace,
          :abstract, :creationdate, :sectionurlid, :papernumber, :url,
          :filefunction, :jel, :keywords, :suppress, :series_id
        ).new

        expose(:paper) { BLANK_PAPER }

        # @return [Array<Structs::Series>]
        expose(:all_series) { series_repo.all }

        # One entry per author slot (1..5), for the `_form` partial (shared
        # with {Edit}) to render without `public_send`-based dynamic
        # dispatch on `paper`.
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

        # The `_form` partial (shared with {Edit}) renders a single
        # create-or-update form from these three, rather than inlining
        # Rails' `form_with`-style "is this persisted?" check and its
        # consequences (the form's `action`, HTTP method override, and
        # submit label) as template logic.
        #
        # @return [Boolean]
        expose(:"persisted?") { |paper| !paper.id.nil? }

        # @return [String]
        expose(:form_action) { |paper| paper.id.nil? ? "/papers" : "/papers/#{paper.id}" }

        # @return [String]
        expose(:submit_label) { |paper| paper.id.nil? ? "Create Paper" : "Update Paper" }
      end
    end
  end
end
