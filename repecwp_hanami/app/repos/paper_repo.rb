# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence gateway for the `papers` relation.
    #
    # A paper is a single working paper belonging to a series (see
    # {SeriesRepo}) via `series_id`.
    class PaperRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Paper>] every paper
      def all = papers.to_a

      # @param attributes [Hash] paper attributes (see the `papers` schema)
      # @return [RepecwpHanami::Structs::Paper] the newly created paper
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        papers.changeset(:create, attributes).commit
      end

      # @return [Integer] the number of papers
      def count = papers.count

      # @param id [Integer] primary key of the paper to delete
      # @return [RepecwpHanami::Structs::Paper] the deleted paper
      def delete(id)
        papers.by_pk(id).changeset(:delete).commit
      end

      # @param id [Integer] primary key of the paper to fetch
      # @return [RepecwpHanami::Structs::Paper] the matching paper
      # @raise [ROM::TupleCountMismatchError] if no paper has that id
      def get(id) = papers.by_pk(id).one!

      # @return [RepecwpHanami::Structs::Paper, nil] the most recently inserted paper
      def last = papers.last

      # @param id [Integer] primary key of the paper to update
      # @param attributes [Hash] attributes to merge into the paper
      # @return [RepecwpHanami::Structs::Paper] the updated paper
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        papers.by_pk(id).changeset(:update, attributes).commit
      end
    end
  end
end
