# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `users` table.
    #
    # Schema only — no query or persistence behavior lives here. See
    # {RepecwpHanami::Repos::UserRepo} for querying and persistence, and
    # {RepecwpHanami::Structs::User} for the struct returned by the repo.
    #
    # @see RepecwpHanami::Repos::UserRepo
    class Users < RepecwpHanami::DB::Relation
      schema :users, infer: true
    end
  end
end
