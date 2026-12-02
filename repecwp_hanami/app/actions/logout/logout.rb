# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Logout
      # `GET /logout` — clears the session and redirects home. Ports `LogoutController#logout`.
      class Logout < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          response.session.clear
          response.redirect_to(routes.path(:root))
        end
      end
    end
  end
end
