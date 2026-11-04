# frozen_string_literal: true

module RepecwpHanami
  module Repos
    class ArchiveRepo < RepecwpHanami::DB::Repo
      def all = archives.to_a

      def get(id) = archives.by_pk(id).one!

      def create(attributes)
        attributes[:created_at] = Time.now
        attributes[:updated_at] = Time.now
        archives.changeset(:create, attributes).commit
      end

      def update(id, attributes)
        attributes[:updated_at] = Time.now
        archives.by_pk(id).changeset(:update, attributes).commit
        get(id)
      end

      def delete(id) = archives.by_pk(id).changeset(:delete).commit
    end
  end
end
