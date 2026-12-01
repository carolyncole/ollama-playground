# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `users` table.
    class Users < RepecwpHanami::DB::Relation
      schema :users, infer: true
    end
  end
end
