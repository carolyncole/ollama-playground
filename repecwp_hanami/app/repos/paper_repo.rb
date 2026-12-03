# frozen_string_literal: true

require "csv"

module RepecwpHanami
  module Repos
    # Queries and persistence for {Relations::Papers}.
    #
    # Ported from the Rails `Paper` model; {#import} replaces its
    # `self.import` class method. Papers are always combined with their
    # {Structs::Series} association so {Structs::Paper#format_file_url} has
    # what it needs.
    class PaperRepo < RepecwpHanami::DB::Repo
      # @return [ROM::Relation] the `papers` relation, combined with its
      #   `:series` association
      def papers_with_series = papers.combine(:series)

      # @param id [Integer]
      # @return [Structs::Paper] combined with its {Structs::Series}
      # @raise [ROM::TupleCountMismatchError] if no paper has that id
      def get(id) = papers_with_series.by_pk(id).one!

      # @return [Array<Structs::Paper>] every paper, each combined with its {Structs::Series}
      def all = papers_with_series.to_a

      # @param attributes [Hash] column values for the new row; `created_at`/
      #   `updated_at` are set automatically
      # @return [Structs::Paper] the newly created paper
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        papers.changeset(:create, attributes).commit
      end

      # @param id [Integer]
      # @param attributes [Hash] column values to change; `updated_at` is
      #   set automatically
      # @return [Structs::Paper] the updated paper
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        papers.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer]
      # @return [void]
      def delete(id) = papers.by_pk(id).delete

      # Same contract as the Rails `Paper.import` class method: one row per
      # paper, headers matching column names.
      #
      # @param csv_path [String] path to a CSV file with a header row whose
      #   column names match the `papers` table's columns
      # @return [void]
      def import(csv_path)
        CSV.foreach(csv_path, headers: true) do |row|
          create(row.to_h.transform_keys(&:to_sym))
        end
      end
    end
  end
end
