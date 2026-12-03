# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Archive` resource, one per Rails controller action.
    module Archives
      # `GET /archives`, `GET /priarch.rdf`, and a JSON-negotiated request
      # (`Accept: application/json`) — ported from Rails'
      # `ArchivesController#index` (`respond_to`'s `format.html`/`format.rdf`
      # branches, plus a JSON format the original `.json.jbuilder` template
      # served; that template itself was lost before this port and could
      # not be recovered, so JSON here serializes
      # {RepecwpHanami::Repos::ArchiveRepo#all}'s structs directly via
      # `Dry::Struct#to_h` instead of reconstructing its exact original
      # shape). Public — `authenticate_user!` was
      # skipped for this action in Rails. `/priarch.rdf` is Rails'
      # `get 'priarch', to: 'archives#index', format: true` route, serving
      # the same action/view/exposures, just the ReDIF-format template
      # (app/templates/archives/index.rdf.erb) instead of the HTML one.
      class Index < RepecwpHanami::Action
        include Deps[view: "views.archives.index"]
        include Deps["repos.archive_repo"]

        config.formats.register(:rdf, "text/plain")
        config.formats.register(:json, "application/json")
        config.formats.accept :html, :rdf, :json

        before :set_format_for_rdf_path

        # JSON bypasses the view entirely (there's no JSON template to
        # pair it with). Any other format renders the view -- still via an
        # explicit `render`, rather than relying on Hanami's auto-render,
        # since auto-render doesn't forward `response.format` to the view,
        # and that's the whole reason this action handles more than one
        # format in the first place.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          return response.body = archive_repo.all.map(&:to_h).to_json if response.format == :json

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
