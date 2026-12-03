# frozen_string_literal: true

require "csv"

module RepecwpHanami
  module Repos
    class PaperRepo < RepecwpHanami::DB::Repo
      def papers_with_series = papers.combine(:series)

      def get(id) = papers_with_series.by_pk(id).one!

      def all = papers_with_series.to_a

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

      def delete(id) = papers.by_pk(id).delete

      # Same contract as the Rails `Paper.import` class method: one row per
      # paper, headers matching column names.
      def import(csv_path)
        CSV.foreach(csv_path, headers: true) do |row|
          create(row.to_h.transform_keys(&:to_sym))
        end
      end
    end
  end
end
