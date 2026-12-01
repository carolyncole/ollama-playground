# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence gateway for the `archives` relation.
    #
    # An archive is a RePEc collection (e.g. a university library's RePEc
    # mirror) that groups one or more series (see {SeriesRepo}).
    class ArchiveRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::Archive>] every archive
      def all = archives.to_a

      # @param attributes [Hash] archive attributes (see the `archives` schema)
      # @return [RepecwpHanami::Structs::Archive] the newly created archive
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        archives.changeset(:create, attributes).commit
      end

      # @return [Integer] the number of archives
      def count = archives.count

      # @param id [Integer] primary key of the archive to delete
      # @return [RepecwpHanami::Structs::Archive] the deleted archive
      def delete(id)
        archives.by_pk(id).changeset(:delete).commit
      end

      # @param id [Integer] primary key of the archive to fetch
      # @return [RepecwpHanami::Structs::Archive] the matching archive
      # @raise [ROM::TupleCountMismatchError] if no archive has that id
      def get(id) = archives.by_pk(id).one!

      # @return [RepecwpHanami::Structs::Archive, nil] the most recently inserted archive
      def last = archives.last

      # @param id [Integer] primary key of the archive to update
      # @param attributes [Hash] attributes to merge into the archive
      # @return [RepecwpHanami::Structs::Archive] the updated archive
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        archives.by_pk(id).changeset(:update, attributes).commit
      end
    end
  end
end
