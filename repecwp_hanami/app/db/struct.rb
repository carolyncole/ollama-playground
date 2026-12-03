# frozen_string_literal: true

require "hanami/db/struct"

module RepecwpHanami
  module DB
    # Abstract base class for every struct in the app.
    #
    # A struct is the immutable, read-only entity a repo returns. It carries
    # pure logic over its own attributes (and any associations combined in
    # by the repo) — nothing here may persist state; writes belong on the
    # repo or an operation.
    #
    # @abstract Subclass to get the struct a repo of the matching name
    #   returns (e.g. `PaperRepo` returns `Structs::Paper` instances).
    class Struct < Hanami::DB::Struct
    end
  end
end
