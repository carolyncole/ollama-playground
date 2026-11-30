# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Ported from Rails' standalone `LogoutController`.
    module Logout
      # `GET /logout` — ported from Rails' `LogoutController#logout`.
      class Destroy < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          request.session.clear
          response.redirect_to("/")
        end
      end
    end
  end
end
