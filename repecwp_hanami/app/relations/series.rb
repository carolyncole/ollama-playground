# frozen_string_literal: true

module RepecwpHanami
  module Relations
    # The `series` table: a publication series (e.g. an institution's working
    # paper series), which has many {Papers}.
    #
    # Ported from the Rails `Series < ActiveRecord::Base` model's
    # `has_many :papers` association.
    class Series < RepecwpHanami::DB::Relation
      schema :series, infer: true do
        associations do
          has_many :papers
        end
      end
    end
  end
end
