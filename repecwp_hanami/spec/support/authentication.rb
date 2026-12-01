# frozen_string_literal: true

# Ported from repecwp/spec/support/authentication.rb. The Rails version stubs
# `ApplicationController#session` directly; Hanami has no action instance to stub from a
# spec, so this hits a real (test-only) route instead, which works the same way whether
# Capybara is driving rack_test or a real browser (Selenium).
def sign_in(user)
  visit "/test/sign_in?user_id=#{user.id}"
end

# Same idea as `sign_in`, for `type: :request` specs (Rack::Test, no Capybara `visit`). The
# session cookie this sets persists across later `get`/`post`/etc. calls in the same example,
# since they share one Rack::Test session.
def sign_in_as(user)
  get "/test/sign_in?user_id=#{user.id}"
end
