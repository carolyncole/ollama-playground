# frozen_string_literal: true

require "hanami/db/relation"

module RepecwpHanami
  # Namespace for the app's persistence building blocks: the abstract
  # {Relation}, {Repo}, and {Struct} base classes.
  module DB
    # Abstract base class for every relation in the app.
    #
    # A relation wraps a single database table (or view) and declares its
    # schema and associations only — no query logic or behavior lives here.
    # Subclass this once per table under `RepecwpHanami::Relations`.
    #
    # @abstract Subclass and call `schema` to define a concrete relation.
    # @see RepecwpHanami::Repos For the layer that queries/persists through a relation.
    class Relation < Hanami::DB::Relation
    end
  end
end
