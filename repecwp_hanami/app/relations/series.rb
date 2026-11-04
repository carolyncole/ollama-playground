# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # Schema for the `series` table — a RePEc working paper series, with
    # many {Papers}.
    #
    # Ported from the Rails `Series < ActiveRecord::Base` model
    # (`has_many :papers`).
    class Series < RepecwpHanami::DB::Relation
      schema :series, infer: true do
        associations do
          has_many :papers
        end
      end
    end
  end
end
