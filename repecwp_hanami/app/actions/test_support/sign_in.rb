# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module TestSupport
      # `GET /test/sign_in?user_id=:id` — test-only backdoor: sets `session[:user_id]`
      # directly so feature/request specs can sign in without a real OmniAuth round trip (see
      # `sign_in`/`sign_in_as` in spec/support/authentication.rb). Only routed when
      # `Hanami.env?(:test)` (see config/routes.rb).
      class SignIn < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          response.session[:user_id] = request.params[:user_id]
          response.format = "text/plain"
          response.body = "ok"
        end
      end
    end
  end
end
