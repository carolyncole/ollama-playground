# frozen_string_literal: true

module RepecwpHanami
  # Querying and persistence, one repo per {RepecwpHanami::Relations}
  # relation — this replaces Rails' `Model.find`/`.create`/`.where` and any
  # of its custom class methods.
  module Repos
    # Persistence and queries for {RepecwpHanami::Structs::Archive}.
    class ArchiveRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Archive>] every archive
      def all = archives.to_a

      # @param id [Integer] the archive's primary key
      # @return [RepecwpHanami::Structs::Archive]
      # @raise [ROM::TupleCountMismatchError] if no archive has this id
      def get(id) = archives.by_pk(id).one!

      # @param attributes [Hash] archive attributes. `created_at`/`updated_at`
      #   are set automatically — ROM has no save callbacks.
      # @return [RepecwpHanami::Structs::Archive] the newly created archive
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        archives.changeset(:create, attributes).commit
      end

      # @param id [Integer] the archive's primary key
      # @param attributes [Hash] attributes to merge. `updated_at` is set
      #   automatically.
      # @return [RepecwpHanami::Structs::Archive] the updated archive
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        archives.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer] the archive's primary key
      # @return [void]
      def delete(id) = archives.by_pk(id).changeset(:delete).commit
    end
  end
end
