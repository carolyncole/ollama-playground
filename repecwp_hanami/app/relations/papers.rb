# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # Schema for the `papers` table — working papers, each optionally
    # belonging to a {Series}.
    #
    # Ported from the Rails `Paper < ActiveRecord::Base` model
    # (`belongs_to :series`). See {RepecwpHanami::Repos::PaperRepo} for how
    # the `series` association gets loaded.
    class Papers < RepecwpHanami::DB::Relation
      schema :papers, infer: true do
        associations do
          belongs_to :series
        end
      end
    end
  end
end
