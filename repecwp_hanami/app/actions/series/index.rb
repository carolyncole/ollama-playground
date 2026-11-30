# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Series` resource, one per Rails controller action.
    module Series
      # `GET /series` (also the app's root `/`) and `GET /priseri.rdf` —
      # ported from Rails' `SeriesController#index` (`respond_to`'s
      # `format.html`/`format.rdf` branches; `format.json` isn't ported).
      # Public. `/priseri.rdf` is Rails' `get 'priseri', to: 'series#index',
      # format: true` route, serving the same action/view/exposures, just
      # the ReDIF-format template (app/templates/series/index.rdf.erb)
      # instead of the HTML one.
      class Index < RepecwpHanami::Action
        include Deps["repos.series_repo", view: "views.series.index"]

        config.formats.register(:rdf, "text/plain")
        config.formats.accept :html, :rdf

        before :set_format_for_rdf_path

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          response[:series] = series_repo.all
          response[:notice] = request.flash[:notice]
          response.render(view, format: response.format)
        end

        private

        # Ported from Rails' content-negotiation-by-extension (`format:
        # true` on the `priseri` route plus `Mime::Type.register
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
