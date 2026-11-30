# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence and querying for {RepecwpHanami::Structs::User}.
    #
    # This is the only place in the app that should talk to the `users`
    # relation directly — callers (actions, operations, rake tasks) go
    # through these methods instead of touching
    # {RepecwpHanami::Relations::Users}.
    #
    # ROM does not manage `created_at`/`updated_at` automatically, so every
    # write method below stamps them by hand.
    class UserRepo < RepecwpHanami::DB::Repo
      # All users in the store.
      #
      # @return [Array<RepecwpHanami::Structs::User>]
      def all = users.to_a

      # Find a single user by primary key.
      #
      # @param id [Integer] the user's id
      # @return [RepecwpHanami::Structs::User]
      # @raise [ROM::TupleCountMismatchError] if no user has that id
      def get(id) = users.by_pk(id).one!

      # Create a new user.
      #
      # @param attributes [Hash] attributes for the new user (e.g. `:provider`, `:uid`, `:role`)
      # @return [RepecwpHanami::Structs::User] the created user
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        users.changeset(:create, attributes).commit
      end

      # Update an existing user.
      #
      # @param id [Integer] the user's id
      # @param attributes [Hash] attributes to change
      # @return [RepecwpHanami::Structs::User] the updated user
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        users.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # Delete a user.
      #
      # @param id [Integer] the user's id
      # @return [RepecwpHanami::Structs::User] the deleted user, as it was before deletion
      def delete(id) = users.by_pk(id).changeset(:delete).commit

      # Find the user matching an OmniAuth provider/uid pair, if any.
      #
      # Ported from the Rails `User.from_omniauth` class method.
      #
      # @param omniauth_hash [Hash] must include `"provider"` and `"uid"` keys
      # @return [RepecwpHanami::Structs::User, nil] the matching user, or `nil` if none exists
      def from_omniauth(omniauth_hash)
        users.where(provider: omniauth_hash["provider"], uid: omniauth_hash["uid"]).to_a.first
      end
    end
  end
end
