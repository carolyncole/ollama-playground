# frozen_string_literal: true

# Regression coverage for a real bug (not just a port gap): the "Login"
# link rendered by app/templates/shared/_menu.html.erb POSTs to
# `/auth/entra_id`, which OmniAuth 2.x's own `AuthenticityTokenProtection`
# -- enabled by default on every strategy's request phase, independent of
# anything Rails-specific -- denies outright unless the POST carries a
# valid per-session CSRF token. A bare `<a data-method="post">` (the only
# UJS-equivalent this app has -- see app/templates/layouts/app.html.erb)
# supplies none on its own; the click handler there attaches one as a
# hidden `authenticity_token` field, read off the page's own `<meta
# name="csrf-token">` tag (app/view.rb's `csrf_meta_token` exposure) --
# the same place/shape Rails' own `csrf_meta_tags`/rails-ujs use, rather
# than a token baked into the link's href.
#
# `type: :request` specs run through the real Rack app, not a bare
# `Action#call` -- needed here since the bug lives in OmniAuth's
# middleware, a layer below any one action. They don't exercise the click
# handler JS itself (no browser here), so they simulate its result: a POST
# with the page's own meta-tag token as a body param.
RSpec.describe "OmniAuth login", type: :request do
  # Extracts the real, server-rendered Login link's href, and the page's
  # CSRF meta tag -- not hand-built ones -- so this fails the same way a
  # real browser click would if the template or the meta tag ever stopped
  # lining up.
  def login_href
    get "/"
    last_response.body[%r{href:\s*'(/auth/entra_id)'}, 1]
  end

  def csrf_meta_token
    last_response.body[/<meta name="csrf-token" content="([^"]+)">/, 1]
  end

  it "embeds a token on the page's CSRF meta tag that OmniAuth's CSRF check accepts" do
    href = login_href
    token = csrf_meta_token
    cookie = last_response.headers["set-cookie"]

    post href, {authenticity_token: token}, "HTTP_COOKIE" => cookie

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
    token = csrf_meta_token
    cookie = last_response.headers["set-cookie"]

    post href, {authenticity_token: token}, "HTTP_COOKIE" => cookie

    expect(last_response.status).to eq(302)
    expect(last_response.headers["location"]).to start_with("https://login.microsoftonline.com/")
  end
end
