# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence gateway for the `users` relation.
    #
    # Users authenticate via OmniAuth (`provider`/`uid`) and may hold an
    # admin `role`.
    class UserRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::User>] every user
      def all = users.to_a

      # Looks up the user matching an OmniAuth identity. Ports `User.from_omniauth` from the
      # Rails app's `app/models/user.rb`.
      #
      # @param provider [String] e.g. "entra_id"
      # @param uid [String]
      # @return [RepecwpHanami::Structs::User, nil] the matching user, or nil if none exists
      def from_omniauth(provider, uid) = users.where(provider:, uid:).one

      # @param attributes [Hash] user attributes (see the `users` schema)
      # @return [RepecwpHanami::Structs::User] the newly created user
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        users.changeset(:create, attributes).commit
      end

      # @return [Integer] the number of users
      def count = users.count

      # @param id [Integer] primary key of the user to delete
      # @return [RepecwpHanami::Structs::User] the deleted user
      def delete(id)
        users.by_pk(id).changeset(:delete).commit
      end

      # @param id [Integer] primary key of the user to fetch
      # @return [RepecwpHanami::Structs::User] the matching user
      # @raise [ROM::TupleCountMismatchError] if no user has that id
      def get(id) = users.by_pk(id).one!

      # @return [RepecwpHanami::Structs::User, nil] the most recently inserted user
      def last = users.last

      # @param id [Integer] primary key of the user to update
      # @param attributes [Hash] attributes to merge into the user
      # @return [RepecwpHanami::Structs::User] the updated user
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        users.by_pk(id).changeset(:update, attributes).commit
      end
    end
  end
end
