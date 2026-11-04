# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "dry/monads"

module RepecwpHanami
  # @abstract Base class for every action in `app/actions/`.
  class Action < Hanami::Action
    # Provide `Success` and `Failure` for pattern matching on operation results
    include Dry::Monads[:result]
  end
end
