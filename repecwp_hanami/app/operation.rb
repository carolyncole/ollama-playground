# auto_register: false
# frozen_string_literal: true

require "dry/operation"

module RepecwpHanami
  # @abstract Base class for fallible business logic in `app/operations/`,
  #   returning `Success`/`Failure` (see the dry-operation docs).
  class Operation < Dry::Operation
  end
end
