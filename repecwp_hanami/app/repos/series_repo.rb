# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence gateway for the `series` relation.
    #
    # A series is a working paper series published under an archive (see
    # {ArchiveRepo}), containing zero or more papers (see {PaperRepo}).
    class SeriesRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Series>] every series, each with its papers
      def all = series.combine(:papers).to_a

      # @param attributes [Hash] series attributes (see the `series` schema)
      # @return [RepecwpHanami::Structs::Series] the newly created series
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        series.changeset(:create, attributes).commit
      end

      # @return [Integer] the number of series
      def count = series.count

      # @param id [Integer] primary key of the series to delete
      # @return [RepecwpHanami::Structs::Series] the deleted series
      def delete(id)
        series.by_pk(id).changeset(:delete).commit
      end

      # @param id [Integer] primary key of the series to fetch
      # @return [RepecwpHanami::Structs::Series] the matching series
      # @raise [ROM::TupleCountMismatchError] if no series has that id
      def get(id) = series.by_pk(id).one!

      # @param id [Integer] primary key of the series to fetch
      # @return [RepecwpHanami::Structs::Series] the matching series, with its papers
      # @raise [ROM::TupleCountMismatchError] if no series has that id
      def get_with_papers(id) = series.combine(:papers).by_pk(id).one!

      # @return [RepecwpHanami::Structs::Series, nil] the most recently inserted series
      def last = series.last

      # @param id [Integer] primary key of the series to update
      # @param attributes [Hash] attributes to merge into the series
      # @return [RepecwpHanami::Structs::Series] the updated series
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        series.by_pk(id).changeset(:update, attributes).commit
      end
    end
  end
end
