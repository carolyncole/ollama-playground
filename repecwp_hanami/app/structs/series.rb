# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # A RePEc working paper series. Attributes only — the Rails `Series`
    # model had no instance methods beyond its `has_many :papers`
    # association.
    class Series < RepecwpHanami::DB::Struct
    end
  end
end
