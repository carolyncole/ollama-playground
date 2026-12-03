# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "dry/monads"

module RepecwpHanami
  # Abstract base class for every HTTP action in the app.
  #
  # Includes `Dry::Monads::Result::Mixin` so an action can pattern-match on
  # the `Success`/`Failure` result of an operation it calls.
  #
  # @abstract Subclass under `RepecwpHanami::Actions` and implement `#handle`.
  class Action < Hanami::Action
    # Provide `Success` and `Failure` for pattern matching on operation results
    include Dry::Monads[:result]
  end
end
