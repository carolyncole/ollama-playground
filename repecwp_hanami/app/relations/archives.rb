# frozen_string_literal: true

module RepecwpHanami
  # ROM relations, one per table, schema-only.
  module Relations
    # ROM relation for the `archives` table.
    #
    # Schema only — no query or persistence behavior lives here. See
    # {RepecwpHanami::Repos::ArchiveRepo} for querying and persistence, and
    # {RepecwpHanami::Structs::Archive} for the struct returned by the repo.
    #
    # @see RepecwpHanami::Repos::ArchiveRepo
    class Archives < RepecwpHanami::DB::Relation
      schema :archives, infer: true
    end
  end
end
