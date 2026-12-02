# frozen_string_literal: true

module RepecwpHanami
  class Routes < Hanami::Routes
    root to: "series.index"

    get "/archives", to: "archives.index"
    get "/archives/new", to: "archives.new"
    post "/archives", to: "archives.create"
    get "/archives/:id", to: "archives.show"
    get "/archives/:id/edit", to: "archives.edit"
    patch "/archives/:id", to: "archives.update"
    delete "/archives/:id", to: "archives.destroy"

    get "/papers", to: "papers.index"
    get "/papers/new", to: "papers.new"
    post "/papers", to: "papers.create"
    get "/papers/:id", to: "papers.show"
    get "/papers/:id/edit", to: "papers.edit"
    patch "/papers/:id", to: "papers.update"
    delete "/papers/:id", to: "papers.destroy"

    get "/series", to: "series.index"
    get "/series/new", to: "series.new"
    post "/series", to: "series.create"
    get "/series/:id", to: "series.show"
    get "/series/:id/edit", to: "series.edit"
    patch "/series/:id", to: "series.update"
    delete "/series/:id", to: "series.destroy"

    # Legacy ReDIF endpoints, ported from Rails' `get 'priarch', to:
    # 'archives#index', format: true` / `get 'priseri', to:
    # 'series#index', format: true` -- same action as the HTML index
    # routes above, just forced to the `:rdf` format (see
    # app/actions/{archives,series}/index.rb).
    get "/priarch.rdf", to: "archives.index"
    get "/priseri.rdf", to: "series.index"

    get "/auth/entra_id/callback", to: "omniauth_callbacks.entra_id"
    # OmniAuth's own default `on_failure` handler (any strategy error --
    # a denied CSRF check, a rejected real login, a provider timeout --
    # not just the callback's own "no matching user" branch, which
    # `omniauth_callbacks.entra_id` above already handles) redirects here
    # with no route of our own previously catching it, so a real failure
    # fell through to Hanami's 404 instead of a page a user could do
    # anything with.
    get "/auth/failure", to: "omniauth_callbacks.failure"
    get "/logout", to: "logout.destroy"
  end
end
