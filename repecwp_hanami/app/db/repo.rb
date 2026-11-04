# frozen_string_literal: true

require "hanami/db/repo"

module RepecwpHanami
  module DB
    # @abstract Base class for every repo in `app/repos/`.
    #
    # A repo's root relation is inferred from its class name (e.g.
    # `ArchiveRepo` infers root `:archives`) and is callable by that relation
    # name (e.g. `archives`) from any instance method.
    class Repo < Hanami::DB::Repo
    end
  end
end
