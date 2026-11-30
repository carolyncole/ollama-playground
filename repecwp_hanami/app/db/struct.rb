# frozen_string_literal: true

require "hanami/db/struct"

module RepecwpHanami
  module DB
    # App-wide base class for ROM structs (e.g. {RepecwpHanami::Structs::Paper}).
    class Struct < Hanami::DB::Struct
    end
  end
end
