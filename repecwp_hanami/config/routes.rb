# frozen_string_literal: true

module RepecwpHanami
  # Ported from `../repecwp`'s `config/routes.rb`. hanami-router has no
  # `resources` helper (layer-mapping.md §1/§3) -- every path is spelled out,
  # mirroring what `resources :archives`/`:series`/`:papers` generated there.
  #
  # Not ported: the legacy `priseri`/`priarch` short URLs and the
  # per-series RDF routes (`Series.find_each { get "#{pri_handle}/..." }`) --
  # RDF rendering itself isn't ported (no spec needs it, and it'd mean
  # re-adding `format:` negotiation this app doesn't otherwise use), so
  # routes that only ever served `.rdf` would have nothing to point at.
  class Routes < Hanami::Routes
    root to: "series.index"

    get "/health.json", to: "health.show"

    get "/archives", to: "archives.index"
    get "/archives/new", to: "archives.new"
    post "/archives", to: "archives.create"
    get "/archives/:id", to: "archives.show"
    get "/archives/:id/edit", to: "archives.edit"
    patch "/archives/:id", to: "archives.update"

    get "/series", to: "series.index"
    get "/series/new", to: "series.new"
    post "/series", to: "series.create"
    get "/series/:id", to: "series.show"
    get "/series/:id/edit", to: "series.edit"
    patch "/series/:id", to: "series.update"

    get "/papers", to: "papers.index"
    get "/papers/new", to: "papers.new"
    post "/papers", to: "papers.create"
    get "/papers/:id", to: "papers.show"
    get "/papers/:id/edit", to: "papers.edit"
    patch "/papers/:id", to: "papers.update"
    delete "/papers/:id", to: "papers.destroy"

    get "/auth/entra_id/callback", to: "omniauth_callbacks.entra_id"
    get "/logout", to: "logout.destroy"
  end
end
