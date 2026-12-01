# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # ROM relation for the `series` table.
    class Series < RepecwpHanami::DB::Relation
      schema :series, infer: true do
        associations do
          has_many :papers
        end
      end
    end
  end
end
