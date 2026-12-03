# frozen_string_literal: true

require "dry/types"

module RepecwpHanami
  # Strict dry-types module shared across the app.
  Types = Dry.Types(default: :strict)

  # Custom types for repos/structs/operations to require explicitly.
  module Types
    # Define your custom types here
  end
end
