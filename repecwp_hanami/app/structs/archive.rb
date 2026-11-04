# frozen_string_literal: true

module RepecwpHanami
  # Immutable, read-only entities returned by {RepecwpHanami::Repos} — pure
  # logic over already-loaded attributes lives here, ported from Rails
  # instance methods that didn't persist anything.
  module Structs
    # A RePEc provider archive. Attributes only — the Rails `Archive` model
    # had no instance methods.
    class Archive < RepecwpHanami::DB::Struct
    end
  end
end
