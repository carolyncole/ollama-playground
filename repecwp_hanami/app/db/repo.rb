# frozen_string_literal: true

require "hanami/db/repo"

module RepecwpHanami
  module DB
    # Abstract base class for every repo in the app.
    #
    # A repo is the only layer allowed to query or persist data. It exposes
    # a reader method named after its root relation (e.g. a `PaperRepo`
    # exposes `papers`) and builds domain-specific finder/command methods on
    # top of it.
    #
    # @abstract Subclass to get a repo for a given relation; the root
    #   relation is inferred from the class name (`PaperRepo` -> `:papers`).
    # @see RepecwpHanami::Structs For the read-only objects a repo returns.
    class Repo < Hanami::DB::Repo
    end
  end
end
