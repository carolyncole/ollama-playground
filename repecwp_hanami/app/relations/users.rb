# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # The `users` table: accounts authenticated through an external
    # `provider` (e.g. `entra_id`), identified by its `uid`.
    #
    # Ported from the Rails `User < ActiveRecord::Base` model, which had no
    # associations.
    class Users < RepecwpHanami::DB::Relation
      schema :users, infer: true
    end
  end
end
