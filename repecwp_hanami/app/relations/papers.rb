# frozen_string_literal: true

module RepecwpHanami
  module Relations
    class Papers < RepecwpHanami::DB::Relation
      schema :papers, infer: true do
        associations do
          belongs_to :series
        end
      end
    end
  end
end
