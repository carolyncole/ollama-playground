# frozen_string_literal: true

module RepecwpHanami
  # Repos: all querying and persistence, one per table.
  module Repos
    # Persistence and querying for {RepecwpHanami::Structs::Archive}.
    #
    # This is the only place in the app that should talk to the `archives`
    # relation directly — callers (actions, operations, rake tasks) go
    # through these methods instead of touching
    # {RepecwpHanami::Relations::Archives}.
    #
    # ROM does not manage `created_at`/`updated_at` automatically, so every
    # write method below stamps them by hand.
    class ArchiveRepo < RepecwpHanami::DB::Repo
      # All archives in the store.
      #
      # @return [Array<RepecwpHanami::Structs::Archive>]
      def all = archives.to_a

      # Find a single archive by primary key.
      #
      # @param id [Integer] the archive's id
      # @return [RepecwpHanami::Structs::Archive]
      # @raise [ROM::TupleCountMismatchError] if no archive has that id
      def get(id) = archives.by_pk(id).one!

      # Create a new archive.
      #
      # @param attributes [Hash] attributes for the new archive (e.g. `:name`, `:handle`, `:url`)
      # @return [RepecwpHanami::Structs::Archive] the created archive
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        archives.changeset(:create, attributes).commit
      end

      # Update an existing archive.
      #
      # @param id [Integer] the archive's id
      # @param attributes [Hash] attributes to change
      # @return [RepecwpHanami::Structs::Archive] the updated archive
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        archives.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # Delete an archive.
      #
      # @param id [Integer] the archive's id
      # @return [RepecwpHanami::Structs::Archive] the deleted archive, as it was before deletion
      def delete(id) = archives.by_pk(id).changeset(:delete).commit
    end
  end
end
