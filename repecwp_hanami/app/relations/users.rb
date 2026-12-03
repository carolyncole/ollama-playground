# frozen_string_literal: true

module RepecwpHanami
  module Relations
    class Users < RepecwpHanami::DB::Relation
      schema :users, infer: true
    end
  end
end
