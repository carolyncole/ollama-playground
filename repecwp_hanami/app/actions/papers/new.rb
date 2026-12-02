# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/new` — ported from Rails' `PapersController#new`.
      # Requires sign-in. The paired view ({Views::Papers::New}) supplies
      # its own blank paper and fetches `all_series` (the Series dropdown)
      # itself.
      class New < RepecwpHanami::Action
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
