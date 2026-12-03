# frozen_string_literal: true

module RepecwpHanami
  # Namespace for the app's relations — schema and association
  # declarations, one per database table.
  module Relations
    # The `archives` table: RePEc archives, each identified by a `handle`.
    #
    # Ported from the Rails `Archive < ActiveRecord::Base` model, which had
    # no associations or custom behavior.
    class Archives < RepecwpHanami::DB::Relation
      schema :archives, infer: true
    end
  end
end
