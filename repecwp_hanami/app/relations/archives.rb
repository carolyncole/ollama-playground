# frozen_string_literal: true

module RepecwpHanami
  # ROM relations — schema and associations only, ported from Rails'
  # `app/models/`. See {RepecwpHanami::Repos} for querying/persistence and
  # {RepecwpHanami::Structs} for the read-only entities relations return.
  module Relations
    # Schema for the `archives` table — RePEc provider archives.
    #
    # Ported from the Rails `Archive < ActiveRecord::Base` model, which had
    # no associations or behavior of its own.
    class Archives < RepecwpHanami::DB::Relation
      schema :archives, infer: true
    end
  end
end
