# frozen_string_literal: true

module RepecwpHanami
  # Namespace for the app's repos — queries and persistence, one per
  # relation.
  module Repos
    # Queries and persistence for {Relations::Archives}.
    #
    # Plain CRUD, ported from the Rails `Archive` model, which added no
    # custom class methods on top of `ActiveRecord::Base`.
    class ArchiveRepo < RepecwpHanami::DB::Repo
      # @param id [Integer]
      # @return [Structs::Archive]
      # @raise [ROM::TupleCountMismatchError] if no archive has that id
      def get(id) = archives.by_pk(id).one!

      # @return [Array<Structs::Archive>] every archive
      def all = archives.to_a

      # @param attributes [Hash] column values for the new row; `created_at`/
      #   `updated_at` are set automatically
      # @return [Structs::Archive] the newly created archive
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        archives.changeset(:create, attributes).commit
      end

      # @param id [Integer]
      # @param attributes [Hash] column values to change; `updated_at` is
      #   set automatically
      # @return [Structs::Archive] the updated archive
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        archives.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer]
      # @return [void]
      def delete(id) = archives.by_pk(id).delete
    end
  end
end
