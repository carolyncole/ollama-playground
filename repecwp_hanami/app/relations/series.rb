# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `series` table.
    #
    # Declares the `has_many :papers` association (a series may have many
    # papers). Schema and associations only — no query or persistence
    # behavior lives here. See {RepecwpHanami::Repos::SeriesRepo} for
    # querying and persistence, and {RepecwpHanami::Structs::Series} for the
    # struct returned by the repo.
    #
    # @see RepecwpHanami::Repos::SeriesRepo
    class Series < RepecwpHanami::DB::Relation
      schema :series, infer: true do
        associations do
          has_many :papers
        end
      end
    end
  end
end
