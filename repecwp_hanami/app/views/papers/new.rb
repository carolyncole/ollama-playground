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
      # `all_series` (the Series dropdown) is a plain `expose :all_series`
      # with no block — {RepecwpHanami::Actions::Papers::New} sets it from
      # {RepecwpHanami::Repos::SeriesRepo#all}; pass it explicitly when
      # rendering this view directly (e.g. in a console or spec) without
      # going through that action.
      class New < RepecwpHanami::View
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
        expose :all_series
        expose :current_user, layout: true
      end
    end
  end
end
