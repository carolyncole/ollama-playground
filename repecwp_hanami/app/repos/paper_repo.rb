# frozen_string_literal: true

require "csv"

module RepecwpHanami
  module Repos
    # Persistence and querying for {RepecwpHanami::Structs::Paper}.
    #
    # This is the only place in the app that should talk to the `papers`
    # relation directly — callers (actions, operations, rake tasks) go
    # through these methods instead of touching
    # {RepecwpHanami::Relations::Papers}.
    #
    # ROM does not manage `created_at`/`updated_at` automatically, so every
    # write method below stamps them by hand.
    class PaperRepo < RepecwpHanami::DB::Repo
      # All papers in the store, each combined with its series.
      #
      # @return [Array<RepecwpHanami::Structs::Paper>]
      def all = paper_with_series.to_a

      # Find a single paper by primary key, combined with its series.
      #
      # @param id [Integer] the paper's id
      # @return [RepecwpHanami::Structs::Paper]
      # @raise [ROM::TupleCountMismatchError] if no paper has that id
      def get(id) = paper_with_series.by_pk(id).one!

      # Create a new paper.
      #
      # @param attributes [Hash] attributes for the new paper (e.g. `:title`, `:series_id`)
      # @return [RepecwpHanami::Structs::Paper] the created paper
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        papers.changeset(:create, attributes).commit
      end

      # Update an existing paper.
      #
      # @param id [Integer] the paper's id
      # @param attributes [Hash] attributes to change
      # @return [RepecwpHanami::Structs::Paper] the updated paper
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        papers.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # Delete a paper.
      #
      # @param id [Integer] the paper's id
      # @return [RepecwpHanami::Structs::Paper] the deleted paper, as it was before deletion
      def delete(id) = papers.by_pk(id).changeset(:delete).commit

      # Bulk-create papers from a CSV file, one row per paper.
      #
      # Ported from the Rails `Paper.import` class method. CSV headers must
      # match paper attribute names (e.g. `title`, `papernumber`, `wpid`).
      #
      # @param path [String] path to a CSV file with a header row
      # @return [void]
      def import(path)
        CSV.foreach(path, headers: true) do |row|
          create(row.to_h.transform_keys(&:to_sym))
        end
      end

      private

      # @return [ROM::Relation] the `papers` relation combined with its `series` association
      def paper_with_series = papers.combine(:series)
    end
  end
end
