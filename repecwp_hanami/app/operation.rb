# auto_register: false
# frozen_string_literal: true

require "dry/operation"

module RepecwpHanami
  # App-wide base class for fallible business logic (`Success`/`Failure`
  # via `step`), subclassed under `app/operations/*.rb`. Not used yet by
  # this app — none of the ported models (Archive, Paper, Series, User)
  # have behavior that fails in a way worth modeling as Success/Failure.
  class Operation < Dry::Operation
  end
end
