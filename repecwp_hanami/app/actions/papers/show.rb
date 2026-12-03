# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/:id` — ported from Rails' `PapersController#show`.
      # Public — `show` is the one papers action in the Rails
      # `skip_before_action :authenticate_user!` list. HTML: a no-op --
      # the view ({Views::Papers::Show}) fetches the paper itself, off
      # the `:id` route param. JSON: handled directly here, same pattern
      # as {Archives::Show}.
      class Show < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        config.formats.register(:json, "application/json")
        config.formats.accept :html, :json

        # @see RepecwpHanami::Action#reject_invalid_params
        # @see Archives::Show
        params do
          required(:id).filled(:integer)
        end

        # @see Archives::Show#handle
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          return unless response.format == :json

          response.body = paper_repo.get(request.params[:id]).to_h.to_json
        end
      end
    end
  end
end
