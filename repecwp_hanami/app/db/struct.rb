# frozen_string_literal: true

require "hanami/db/struct"

module RepecwpHanami
  module DB
    # @abstract Base class for every struct in `app/structs/`.
    #
    # Structs are immutable (`Dry::Struct` under the hood) — anything that
    # needs to persist state belongs in a repo, not here.
    class Struct < Hanami::DB::Struct
    end
  end
end
