# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `papers` table.
    #
    # Declares the `belongs_to :series` association (a paper belongs to one
    # series via `series_id`). Schema and associations only — no query or
    # persistence behavior lives here. See {RepecwpHanami::Repos::PaperRepo}
    # for querying and persistence, and {RepecwpHanami::Structs::Paper} for
    # the struct returned by the repo.
    #
    # @see RepecwpHanami::Repos::PaperRepo
    class Papers < RepecwpHanami::DB::Relation
      schema :papers, infer: true do
        associations do
          belongs_to :series
        end
      end
    end
  end
end
