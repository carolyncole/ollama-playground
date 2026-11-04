# frozen_string_literal: true

require "csv"

module RepecwpHanami
  module Repos
    class PaperRepo < RepecwpHanami::DB::Repo
      def all = papers_with_series.to_a

      def get(id) = papers_with_series.by_pk(id).one!

      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        papers.changeset(:create, attributes).commit
      end

      def update(id, attributes)
        attributes[:updated_at] = Time.now
        papers.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      def delete(id) = papers.by_pk(id).changeset(:delete).commit

      # Mirrors Paper.import(csv_string) from the Rails model: creates one
      # paper per CSV row, using the row's own column headers as attributes.
      # (Despite its Rails name, the argument is a file path, not CSV content.)
      def import(csv_path)
        CSV.foreach(csv_path, headers: true).map { |row| create(row.to_h.transform_keys(&:to_sym)) }
      end

      private

      def papers_with_series = papers.combine(:series)
    end
  end
end
