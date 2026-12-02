# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Archive` resource, one per Rails controller action.
    module Archives
      # `GET /archives` and `GET /priarch.rdf` — ported from Rails'
      # `ArchivesController#index` (`respond_to`'s `format.html`/`format.rdf`
      # branches; `format.json` isn't ported). Public — `authenticate_user!`
      # was skipped for this action in Rails. `/priarch.rdf` is Rails'
      # `get 'priarch', to: 'archives#index', format: true` route, serving
      # the same action/view/exposures, just the ReDIF-format template
      # (app/templates/archives/index.rdf.erb) instead of the HTML one.
      class Index < RepecwpHanami::Action
        include Deps[view: "views.archives.index"]

        config.formats.register(:rdf, "text/plain")
        config.formats.accept :html, :rdf

        before :set_format_for_rdf_path

        # The view fetches `archives` itself ({Views::Archives::Index}) —
        # this still has to explicitly `render`, rather than rely on
        # Hanami's auto-render, since auto-render doesn't forward
        # `response.format` to the view, and that's the whole reason this
        # action exists in two formats.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          response.render(view, format: response.format)
        end

        private

        # Ported from Rails' content-negotiation-by-extension (`format:
        # true` on the `priarch` route plus `Mime::Type.register
        # "text/plain", :rdf`) -- there's no `:id`-style param to key off
        # (see the JSON pattern in the rails-to-hanami skill §6), so this
        # keys off the request path itself instead.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def set_format_for_rdf_path(request, response)
          response.format = :rdf if request.path.end_with?(".rdf")
        end
      end
    end
  end
end
