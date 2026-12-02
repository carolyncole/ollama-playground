# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/:id/edit` — ported from Rails' `PapersController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Papers::Edit}) renders the form.
      # That view fetches both the paper and the Series dropdown itself.
      class Edit < RepecwpHanami::Action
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
