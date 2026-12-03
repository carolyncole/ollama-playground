# frozen_string_literal: true

module RepecwpHanami
  module Relations
    class Archives < RepecwpHanami::DB::Relation
      schema :archives, infer: true
    end
  end
end
