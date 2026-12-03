# frozen_string_literal: true

module RepecwpHanami
  module Repos
    class UserRepo < RepecwpHanami::DB::Repo
      def get(id) = users.by_pk(id).one!

      def find_by_uid(uid) = users.where(uid: uid).one

      # Same contract as the Rails `User.from_omniauth` class method.
      def from_omniauth(omniauth_hash)
        users.where(provider: omniauth_hash["provider"], uid: omniauth_hash["uid"]).one
      end

      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        users.changeset(:create, attributes).commit
      end

      def update(id, attributes)
        attributes[:updated_at] = Time.now
        users.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      def delete(id) = users.by_pk(id).delete
    end
  end
end
