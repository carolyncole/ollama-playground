# frozen_string_literal: true

module RepecwpHanami
  module Repos
    class SeriesRepo < RepecwpHanami::DB::Repo
      def all = series.to_a

      def get(id) = series.by_pk(id).one!

      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        series.changeset(:create, attributes).commit
      end

      def update(id, attributes)
        attributes[:updated_at] = Time.now
        series.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      def delete(id) = series.by_pk(id).changeset(:delete).commit
    end
  end
end
