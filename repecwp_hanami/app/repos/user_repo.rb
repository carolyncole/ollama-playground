# frozen_string_literal: true

module RepecwpHanami
  module Repos
    class UserRepo < RepecwpHanami::DB::Repo
      def all = users.to_a

      def get(id) = users.by_pk(id).one!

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

      def delete(id) = users.by_pk(id).changeset(:delete).commit

      # Mirrors User.from_omniauth(hash) from the Rails model.
      def from_omniauth(omniauth_hash)
        users.where(provider: omniauth_hash["provider"], uid: omniauth_hash["uid"]).one
      end
    end
  end
end
