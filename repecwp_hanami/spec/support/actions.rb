# frozen_string_literal: true

require "warden"

# Shared helper for spec/actions/*_spec.rb. An action needs no HTTP
# server/router to test -- `SomeAction.new.call(env_hash)` runs it directly,
# treating the hash as the Rack `env` itself (see
# Hanami::Extensions::Action::InstanceMethods#call), so a `"warden"` key in
# that hash reaches {RepecwpHanami::Action#current_user} exactly the way the
# real `Warden::Manager` middleware (config/app.rb) would.
module ActionsHelpers
  # @param uid [String, nil] the signed-in user's uid, or nil for a guest
  #   session that Warden itself couldn't authenticate
  # @return [Hash] an env hash fragment with a fake Warden proxy, to merge
  #   into the hash passed to `Action#call`
  def warden_as(uid)
    {"warden" => instance_double(Warden::Proxy, user: uid)}
  end
end

RSpec.configure do |config|
  config.include ActionsHelpers
end
