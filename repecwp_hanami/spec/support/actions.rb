# frozen_string_literal: true

# Helper for action unit specs (`spec/actions/**/*_spec.rb`). An action
# needs no router or HTTP server to test -- `SomeAction.new.call(env_hash)`
# runs it directly and hands back a real `Hanami::Action::Response`. The
# session is just another env key (`Rack::RACK_SESSION`, "rack.session"),
# so a signed-in request is a plain hash merge, no real
# `/auth/entra_id/callback` round trip required (that's what the
# `sign_in`-through-OmniAuth-test-mode path in spec/support/omniauth.rb is
# for, at the feature-spec level).
module ActionHelpers
  # The env entry that makes an action see `user` as `current_user` (see
  # {RepecwpHanami::Action#current_user}), mirroring the `session[:omniauth]`
  # shape the real `/auth/entra_id/callback` action writes.
  #
  # @param user [RepecwpHanami::Structs::User]
  # @return [Hash]
  def signed_in_env(user)
    {"rack.session" => {"omniauth" => {"provider" => user.provider, "uid" => user.uid}}}
  end
end

RSpec.configure do |config|
  config.include ActionHelpers
end
