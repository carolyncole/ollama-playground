# frozen_string_literal: true

module RepecwpHanami
  module Repos
    # Persistence and queries for {RepecwpHanami::Structs::User}.
    class UserRepo < RepecwpHanami::DB::Repo
      # @return [Array<RepecwpHanami::Structs::User>] every user
      def all = users.to_a

      # @param id [Integer] the user's primary key
      # @return [RepecwpHanami::Structs::User]
      # @raise [ROM::TupleCountMismatchError] if no user has this id
      def get(id) = users.by_pk(id).one!

      # @param attributes [Hash] user attributes. `created_at`/`updated_at`
      #   are set automatically — ROM has no save callbacks.
      # @return [RepecwpHanami::Structs::User] the newly created user
      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        users.changeset(:create, attributes).commit
      end

      # @param id [Integer] the user's primary key
      # @param attributes [Hash] attributes to merge. `updated_at` is set
      #   automatically.
      # @return [RepecwpHanami::Structs::User] the updated user
      def update(id, attributes)
        attributes[:updated_at] = Time.now
        users.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      # @param id [Integer] the user's primary key
      # @return [void]
      def delete(id) = users.by_pk(id).changeset(:delete).commit

      # Looks up a user by uid alone -- what Warden actually has on hand
      # after login (see {RepecwpHanami::Action#current_user}): it stores
      # only the uid in the session, not a provider/uid pair, the same way a
      # spec's `login_as user.uid` only knows the uid.
      #
      # @param uid [String] the user's uid
      # @return [RepecwpHanami::Structs::User, nil]
      def find_by_uid(uid) = users.where(uid: uid).one

      # Mirrors `User.from_omniauth(hash)` from the Rails model.
      #
      # @param omniauth_hash [Hash] an OmniAuth auth hash, read via the
      #   string keys `"provider"` and `"uid"` (matching the Rails original)
      # @return [RepecwpHanami::Structs::User, nil] the matching user, or nil if none matches
      def from_omniauth(omniauth_hash)
        users.where(provider: omniauth_hash["provider"], uid: omniauth_hash["uid"]).one
      end
    end
  end
end
