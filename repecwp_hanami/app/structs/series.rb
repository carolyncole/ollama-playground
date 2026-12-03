# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # A single publication series, returned by {Repos::SeriesRepo}.
    #
    # Ported from the Rails `Series` model, which had no custom behavior
    # beyond its `has_many :papers` association.
    class Series < RepecwpHanami::DB::Struct
    end
  end
end
