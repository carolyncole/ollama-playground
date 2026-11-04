# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # Schema for the `users` table — authenticated via OmniAuth (see
    # {RepecwpHanami::Repos::UserRepo#from_omniauth}).
    #
    # Ported from the Rails `User < ActiveRecord::Base` model.
    class Users < RepecwpHanami::DB::Relation
      schema :users, infer: true
    end
  end
end
