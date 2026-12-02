# frozen_string_literal: true

# Regression coverage for a real bug (not just a port gap): the "Login"
# link rendered by app/templates/shared/_menu.html.erb POSTs to
# `/auth/entra_id`, which OmniAuth 2.x's own `AuthenticityTokenProtection`
# -- enabled by default on every strategy's request phase, independent of
# anything Rails-specific -- denies outright unless the POST carries a
# valid per-session CSRF token. A bare `<a data-method="post">` (the only
# UJS-equivalent this app has -- see app/templates/layouts/app.html.erb)
# supplies none, so every real click crashed with
# `OmniAuth::AuthenticityError` before `app/views/helpers.rb`'s
# `omniauth_authenticity_token` started embedding one in the link's href.
#
# `type: :request` specs run through the real Rack app, not a bare
# `Action#call` -- needed here since the bug lives in OmniAuth's
# middleware, a layer below any one action.
RSpec.describe "OmniAuth login", type: :request do
  # Extracts the real, server-rendered Login link -- not a hand-built one
  # -- so this fails the same way a real browser click would if the
  # template ever stops embedding a valid token.
  def login_href
    get "/"
    last_response.body[%r{href:\s*'(/auth/entra_id\?authenticity_token=[^']+)'}, 1]
  end

  it "embeds a token on the Login link that OmniAuth's CSRF check accepts" do
    href = login_href
    cookie = last_response.headers["set-cookie"]

    post href, {}, "HTTP_COOKIE" => cookie

    expect(last_response.status).to eq(302)
    expect(last_response.headers["location"]).not_to match(%r{/auth/failure})
  end

  it "without a token, is denied by OmniAuth's CSRF check (proves the check itself is live) " \
     "and still degrades gracefully, via omniauth_callbacks.failure" do
    get "/"
    cookie = last_response.headers["set-cookie"]

    # `OmniAuth::FailureEndpoint` only takes this graceful path when
    # `ENV["RACK_ENV"] != "development"` (see the skill's §4 writeup) --
    # otherwise it re-raises instead. A `js: true` system spec earlier in
    # the same process (its embedded Puma server sets `RACK_ENV`) leaves
    # that var set to `"development"` for the rest of this process, which
    # would make this example's outcome depend on suite run order. Pin it
    # explicitly: this example is about OmniAuth's graceful-redirect
    # behavior specifically, not about reproducing that other path.
    original_rack_env = ENV["RACK_ENV"]
    ENV["RACK_ENV"] = "test"

    post "/auth/entra_id", {}, "HTTP_COOKIE" => cookie

    expect(last_response.status).to eq(302)
    expect(last_response.headers["location"]).to match(%r{\A/auth/failure\?})

    follow_redirect!
    expect(last_response).to be_redirect
    expect(last_response.headers["location"]).to eq("/")
  ensure
    ENV["RACK_ENV"] = original_rack_env
  end

  it "the real (non-test-mode) request phase redirects to Microsoft, not a crash", :no_omniauth_test_mode do
    href = login_href
    cookie = last_response.headers["set-cookie"]

    post href, {}, "HTTP_COOKIE" => cookie

    expect(last_response.status).to eq(302)
    expect(last_response.headers["location"]).to start_with("https://login.microsoftonline.com/")
  end
end
