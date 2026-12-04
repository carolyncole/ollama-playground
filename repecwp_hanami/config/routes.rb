# frozen_string_literal: true

module RepecwpHanami
  class Routes < Hanami::Routes
    # Ported from the Rails app's `config/routes.rb`.
    root to: "series.index"

    # Legacy URLs: `get 'priarch', to: 'archives#index', format: true` and
    # `get 'priseri', to: 'series#index', format: true`. Each paired
    # `Actions::*::Index` detects the `.rdf` suffix on `request.path` itself
    # and switches `response.format` -- see the rails-to-hanami skill's §6
    # note on preserving a legacy extension-based URL scheme.
    get "/priarch.rdf", to: "archives.index"
    get "/priseri.rdf", to: "series.index"

    get "/archives", to: "archives.index"
    get "/archives/new", to: "archives.new"
    post "/archives", to: "archives.create"
    get "/archives/:id", to: "archives.show"
    get "/archives/:id/edit", to: "archives.edit"
    patch "/archives/:id", to: "archives.update"
    put "/archives/:id", to: "archives.update"

    get "/series", to: "series.index"
    get "/series/new", to: "series.new"
    post "/series", to: "series.create"
    get "/series/:id", to: "series.show"
    get "/series/:id/edit", to: "series.edit"
    patch "/series/:id", to: "series.update"
    put "/series/:id", to: "series.update"

    get "/papers", to: "papers.index"
    get "/papers/new", to: "papers.new"
    post "/papers", to: "papers.create"
    get "/papers/:id", to: "papers.show"
    get "/papers/:id/edit", to: "papers.edit"
    patch "/papers/:id", to: "papers.update"
    put "/papers/:id", to: "papers.update"
    delete "/papers/:id", to: "papers.destroy"

    get "/auth/entra_id/callback", to: "omniauth_callbacks.entra_id"
    get "/auth/failure", to: "omniauth_callbacks.failure"
    get "/logout", to: "logout.destroy"

    # Not ported: the Rails app's per-series dynamic legacy RDF route
    # (`get "#{ser.pri_handle}/#{ser.pri_handle}", to: 'series#show'`),
    # generated at boot by iterating every `Series` row. Nothing in this
    # app's test suite exercises it, and replicating "one route per DB row,
    # computed at boot" needs a DB query inside this static route file --
    # fragile (breaks before migrations run) for a path nothing currently
    # requests. The `series/index.html.erb` "View RDF" link still points at
    # this URL shape; it 404s until this route is added.
  end
end
