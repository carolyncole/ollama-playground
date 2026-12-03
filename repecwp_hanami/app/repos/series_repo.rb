# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Queries and persistence for {Relations::Series}.
    #
    # Plain CRUD, ported from the Rails `Series` model, which added no
    # custom class methods on top of `ActiveRecord::Base`.
    class SeriesRepo < RepecwpHanami::DB::Repo
      # @return [ROM::Relation] the `series` relation, combined with its
      #   `:papers` association
      def series_with_papers = series.combine(:papers)

      # @param id [Integer]
      # @return [Structs::Series] combined with its {Structs::Paper}s
      # @raise [ROM::TupleCountMismatchError] if no series has that id
      def get(id) = series_with_papers.by_pk(id).one!

      # @return [Array<Structs::Series>] every series, each combined with its {Structs::Paper}s
      def all = series_with_papers.to_a

      # @param attributes [Hash] column values for the new row; `created_at`/
      #   `updated_at` are set automatically
      # @return [Structs::Series] the newly created series
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        series.changeset(:create, attributes).commit
      end

      # @param id [Integer]
      # @param attributes [Hash] column values to change; `updated_at` is
      #   set automatically
      # @return [Structs::Series] the updated series
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        series.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer]
      # @return [void]
      def delete(id) = series.by_pk(id).delete
    end
  end
end
