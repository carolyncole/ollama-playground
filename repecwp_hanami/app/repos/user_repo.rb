# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Queries and persistence for {Relations::Users}.
    #
    # Ported from the Rails `User` model; {#find_by_uid} and
    # {#from_omniauth} replace its `self.from_omniauth` class method.
    class UserRepo < RepecwpHanami::DB::Repo
      # @param id [Integer]
      # @return [Structs::User]
      # @raise [ROM::TupleCountMismatchError] if no user has that id
      def get(id) = users.by_pk(id).one!

      # @param uid [String]
      # @return [Structs::User, nil] the matching user, or `nil` if none exists
      def find_by_uid(uid) = users.where(uid: uid).one

      # Same contract as the Rails `User.from_omniauth` class method.
      #
      # @param omniauth_hash [Hash] an OmniAuth auth hash (or any hash with
      #   string `"provider"`/`"uid"` keys)
      # @return [Structs::User, nil] the matching user, or `nil` if none exists
      def from_omniauth(omniauth_hash)
        users.where(provider: omniauth_hash["provider"], uid: omniauth_hash["uid"]).one
      end

      # @param attributes [Hash] column values for the new row; `created_at`/
      #   `updated_at` are set automatically
      # @return [Structs::User] the newly created user
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        users.changeset(:create, attributes).commit
      end

      # @param id [Integer]
      # @param attributes [Hash] column values to change; `updated_at` is
      #   set automatically
      # @return [Structs::User] the updated user
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        users.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer]
      # @return [void]
      def delete(id) = users.by_pk(id).delete
    end
  end
end
