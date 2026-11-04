# frozen_string_literal: true

require "hanami/db/relation"

module RepecwpHanami
  # Shared base classes for the relation/repo/struct layers, subclassed once
  # per concern in {RepecwpHanami::Relations}, {RepecwpHanami::Repos}, and
  # {RepecwpHanami::Structs}.
  module DB
    # @abstract Base class for every relation in `app/relations/`.
    #
    # A relation only declares schema and associations — no querying or
    # persistence logic. See {RepecwpHanami::DB::Repo} for that.
    class Relation < Hanami::DB::Relation
    end
  end
end
