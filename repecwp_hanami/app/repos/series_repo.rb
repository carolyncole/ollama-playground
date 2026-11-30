# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence and querying for {RepecwpHanami::Structs::Series}.
    #
    # This is the only place in the app that should talk to the `series`
    # relation directly — callers (actions, operations, rake tasks) go
    # through these methods instead of touching
    # {RepecwpHanami::Relations::Series}.
    #
    # ROM does not manage `created_at`/`updated_at` automatically, so every
    # write method below stamps them by hand.
    class SeriesRepo < RepecwpHanami::DB::Repo
      # All series in the store, each combined with its papers.
      #
      # @return [Array<RepecwpHanami::Structs::Series>]
      def all = series_with_papers.to_a

      # Find a single series by primary key, combined with its papers.
      #
      # @param id [Integer] the series' id
      # @return [RepecwpHanami::Structs::Series]
      # @raise [ROM::TupleCountMismatchError] if no series has that id
      def get(id) = series_with_papers.by_pk(id).one!

      # Create a new series.
      #
      # @param attributes [Hash] attributes for the new series (e.g. `:name`, `:base_url`)
      # @return [RepecwpHanami::Structs::Series] the created series
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        series.changeset(:create, attributes).commit
      end

      # Update an existing series.
      #
      # @param id [Integer] the series' id
      # @param attributes [Hash] attributes to change
      # @return [RepecwpHanami::Structs::Series] the updated series
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        series.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # Delete a series.
      #
      # @param id [Integer] the series' id
      # @return [RepecwpHanami::Structs::Series] the deleted series, as it was before deletion
      def delete(id) = series.by_pk(id).changeset(:delete).commit

      private

      # @return [ROM::Relation] the `series` relation combined with its `papers` association
      def series_with_papers = series.combine(:papers)
    end
  end
end
