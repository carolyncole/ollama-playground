# frozen_string_literal: true

module RepecwpHanami
  class Routes < Hanami::Routes
    root to: "series.index"

    resources :archives
    resources :papers

    # "series" is uncountable (singular == plural), so `resources :series` would collide
    # index/show under the same route name. Routes are defined by hand instead, matching
    # the Rails app's own `series_index_path`/`series_path` naming.
    get "/series", to: "series.index", as: :series_index
    post "/series", to: "series.create"
    get "/series/new", to: "series.new", as: :new_series
    get "/series/:id", to: "series.show", as: :series
    get "/series/:id/edit", to: "series.edit", as: :edit_series
    patch "/series/:id", to: "series.update"
    delete "/series/:id", to: "series.destroy"

    # Legacy RDF endpoints (`get 'priarch', format: true` / `get 'priseri', format: true`
    # in the Rails app), linked from the "RDF Files" menu.
    get "/priarch.rdf", to: "archives.rdf", as: :priarch
    get "/priseri.rdf", to: "series.rdf", as: :priseri

    # OmniAuth: `POST /auth/entra_id` itself is handled by the `OmniAuth::Builder` middleware
    # (config/app.rb), never reaching the router. Only the callback and logout need routes,
    # matching the Rails app's own `config/routes.rb`.
    get "/auth/entra_id/callback", to: "omniauth_callbacks.entra_id"
    get "/logout", to: "logout.logout"

    # Test-only backdoor so feature specs can sign in without a real OmniAuth round trip,
    # mirroring the Rails spec helper's `sign_in` (which stubs `session[:omniauth]` directly).
    get "/test/sign_in", to: "test_support.sign_in" if Hanami.env?(:test)
  end
end
