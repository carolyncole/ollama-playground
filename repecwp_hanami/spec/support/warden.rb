# frozen_string_literal: true

require "warden/test/helpers"

# Gives feature specs `login_as user.uid` (replacing Devise's `sign_in` test
# helper -- see layer-mapping.md §4/§9). Warden only ever stores the uid
# itself (see RepecwpHanami::Action#current_user), so `login_as` is always
# called with a uid string, not a user struct.
Warden.test_mode!

RSpec.configure do |config|
  config.include Warden::Test::Helpers, type: :feature
  config.after(:each, type: :feature) { Warden.test_reset! }
end
