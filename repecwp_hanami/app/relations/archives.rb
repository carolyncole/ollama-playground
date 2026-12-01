# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `archives` table.
    class Archives < RepecwpHanami::DB::Relation
      schema :archives, infer: true
    end
  end
end
