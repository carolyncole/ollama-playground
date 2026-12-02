# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module OmniauthCallbacks
      # `GET /auth/failure` — OmniAuth's own default `on_failure` redirect
      # target (`OmniAuth::FailureEndpoint#redirect_to_failure`) for any
      # strategy error: a denied CSRF check on the request phase, a
      # rejected real sign-in, a provider timeout. Rails has no literal
      # equivalent action to port (OmniAuth's redirect target is the same
      # regardless of framework); this is the minimal graceful landing
      # spot a bare `hanami new` app doesn't get for free.
      class Failure < RepecwpHanami::Action
        # @param request [Hanami::Action::Request] `params[:message]` is
        #   OmniAuth's short failure reason (e.g. "forbidden",
        #   "invalid_credentials")
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          response.flash[:notice] = "Could not authenticate you from Princeton account because \"#{request.params[:message]}\"."
          response.redirect_to("/")
        end
      end
    end
  end
end
