# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Paper` resource, one per Rails controller action.
    module Papers
      # `GET /papers` — ported from Rails' `PapersController#index`.
      # Requires sign-in (unlike archives/series, `index` is NOT in the
      # `skip_before_action :authenticate_user!` list) -- including for a
      # JSON-negotiated request, same as HTML. HTML: a no-op -- the view
      # ({Views::Papers::Index}) fetches `papers` itself. JSON: handled
      # directly here, same pattern as {Archives::Index}.
      class Index < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        config.formats.register(:json, "application/json")
        config.formats.accept :html, :json

        before :require_authentication

        # @see Archives::Index#handle
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          return unless response.format == :json

          response.body = paper_repo.all.map(&:to_h).to_json
        end
      end
    end
  end
end
