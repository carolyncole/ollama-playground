# auto_register: false
# frozen_string_literal: true

require "dry/operation"

module RepecwpHanami
  # Abstract base class for fallible business logic.
  #
  # Subclasses implement `#call` and build it from `step` calls, each
  # returning a `Dry::Monads::Result::Success`/`Failure`. A plain (non-Result)
  # return value from `#call` is automatically wrapped in `Success`; a
  # `step`-raised `Failure` short-circuits the rest of the method.
  #
  # @abstract Subclass under `RepecwpHanami::Operations` and implement `#call`.
  # @see https://dry-rb.org/gems/dry-operation dry-operation docs
  class Operation < Dry::Operation
  end
end
