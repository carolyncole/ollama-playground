# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `Paper` resource, one per Rails controller action.
    module Papers
      # `GET /papers` — ported from Rails' `PapersController#index`.
      # Requires sign-in (unlike archives/series, `index` is NOT in the
      # `skip_before_action :authenticate_user!` list). No-op otherwise:
      # the view ({Views::Papers::Index}) fetches `papers` itself.
      class Index < RepecwpHanami::Action
        before :require_authentication

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
