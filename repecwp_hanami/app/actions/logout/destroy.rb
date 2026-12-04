# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Logout
      # Ported from the Rails `LogoutController#logout`. Direct Warden
      # logout, no Devise `destroy_user_session` to call.
      class Destroy < RepecwpHanami::Action
        def handle(request, response)
          warden_session(request)&.logout(:default) if warden_session(request)&.user
          response.redirect_to "/"
        end
      end
    end
  end
end
