# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module TestSupport
      # `GET /test/sign_in?provider=:p&uid=:uid` — test-only backdoor: sets
      # `session[:omniauth]` directly, the same shape `Actions::OmniauthCallbacks::EntraId`
      # would set after a real round trip, so feature/request specs can sign in without one
      # (see `sign_in`/`sign_in_as` in spec/support/authentication.rb). Only routed when
      # `Hanami.env?(:test)` (see config/routes.rb).
      class SignIn < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          response.session[:omniauth] = {
            "provider" => request.params[:provider],
            "uid" => request.params[:uid]
          }
          response.format = "text/plain"
          response.body = "ok"
        end
      end
    end
  end
end
