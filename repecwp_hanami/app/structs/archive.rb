# frozen_string_literal: true

module RepecwpHanami
  # Namespace for the app's structs — the immutable, read-only entities
  # repos return.
  module Structs
    # A single RePEc archive, returned by {Repos::ArchiveRepo}.
    #
    # Ported from the Rails `Archive` model, which had no custom behavior.
    class Archive < RepecwpHanami::DB::Struct
    end
  end
end
