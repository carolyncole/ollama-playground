# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence and queries for {RepecwpHanami::Structs::Series}.
    class SeriesRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Series>] every series, with `papers` combined
      #   (the index view shows each series' paper count)
      def all = series.combine(:papers).to_a

      # @param id [Integer] the series' primary key
      # @return [RepecwpHanami::Structs::Series]
      # @raise [ROM::TupleCountMismatchError] if no series has this id
      def get(id) = series.by_pk(id).one!

      # @param attributes [Hash] series attributes. `created_at`/`updated_at`
      #   are set automatically — ROM has no save callbacks.
      # @return [RepecwpHanami::Structs::Series] the newly created series
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        series.changeset(:create, attributes).commit
      end

      # @param id [Integer] the series' primary key
      # @param attributes [Hash] attributes to merge. `updated_at` is set
      #   automatically.
      # @return [RepecwpHanami::Structs::Series] the updated series
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        series.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer] the series' primary key
      # @return [void]
      def delete(id) = series.by_pk(id).changeset(:delete).commit
    end
  end
end
