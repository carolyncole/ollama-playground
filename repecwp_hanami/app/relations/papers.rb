# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # The `papers` table: individual working papers, each belonging to a
    # {Series}.
    #
    # Ported from the Rails `Paper < ActiveRecord::Base` model's
    # `belongs_to :series` association.
    class Papers < RepecwpHanami::DB::Relation
      schema :papers, infer: true do
        associations do
          belongs_to :series
        end
      end
    end
  end
end
