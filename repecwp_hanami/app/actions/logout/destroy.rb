# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Ported from `../repecwp`'s `LogoutController`.
    module Logout
      # GET /logout -- mirrors `LogoutController#logout` (`reset_session` +
      # redirect to `/`).
      class Destroy < RepecwpHanami::Action
        # @return [void]
        def handle(request, response)
          request.env["warden"]&.logout
          request.session.clear
          response.redirect_to("/")
        end
      end
    end
  end
end
