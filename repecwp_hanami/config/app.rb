# frozen_string_literal: true

require "hanami"

# A Hanami port of the `repecwp` Rails app (see `../repecwp`), currently a
# models-only slice: {RepecwpHanami::Relations}, {RepecwpHanami::Repos}, and
# {RepecwpHanami::Structs} for the `archives`, `papers`, `series`, and
# `users` tables.
module RepecwpHanami
  # The app's Hanami::App subclass — see `config/app.rb`.
  class App < Hanami::App
  end
end
