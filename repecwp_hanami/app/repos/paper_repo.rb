# frozen_string_literal: true

require "csv"

module RepecwpHanami
  module Repos
    # Persistence and queries for {RepecwpHanami::Structs::Paper}.
    #
    # `#all` and `#get` always load the paper's `series` association via
    # `combine`, since {RepecwpHanami::Structs::Paper#format_file_url} needs
    # it.
    class PaperRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Paper>] every paper, with `series` combined
      def all = papers_with_series.to_a

      # @param id [Integer] the paper's primary key
      # @return [RepecwpHanami::Structs::Paper] with `series` combined (nil if the paper has none)
      # @raise [ROM::TupleCountMismatchError] if no paper has this id
      def get(id) = papers_with_series.by_pk(id).one!

      # @param attributes [Hash] paper attributes. `created_at`/`updated_at`
      #   are set automatically — ROM has no save callbacks.
      # @return [RepecwpHanami::Structs::Paper] the newly created paper
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        papers.changeset(:create, attributes).commit
      end

      # @param id [Integer] the paper's primary key
      # @param attributes [Hash] attributes to merge. `updated_at` is set
      #   automatically.
      # @return [RepecwpHanami::Structs::Paper] the updated paper, with `series` combined
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        papers.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer] the paper's primary key
      # @return [void]
      def delete(id) = papers.by_pk(id).changeset(:delete).commit

      # Every paper belonging to one series -- what `Series::Show`'s view
      # needs (see RepecwpHanami::Views::Series::Show), since
      # {RepecwpHanami::Repos::SeriesRepo#get} doesn't combine `papers`.
      # Mirrors Rails' `@series.papers`.
      #
      # @param series_id [Integer]
      # @return [Array<RepecwpHanami::Structs::Paper>]
      def for_series(series_id) = papers.where(series_id: series_id).to_a

      # Mirrors `Paper.import(csv_string)` from the Rails model: creates one
      # paper per CSV row, using the row's own column headers as attributes.
      # (Despite its Rails name, the argument is a file path, not CSV content.)
      #
      # @param csv_path [String, Pathname] path to a CSV file whose header
      #   row names paper attributes (e.g. `title`, `papernumber`)
      # @return [Array<RepecwpHanami::Structs::Paper>] one created paper per CSV row
      def import(csv_path)
        CSV.foreach(csv_path, headers: true).map { |row| create(row.to_h.transform_keys(&:to_sym)) }
      end

      private

      # @return [ROM::Relation] the `papers` relation with `series` combined
      # @api private
      def papers_with_series = papers.combine(:series)
    end
  end
end
