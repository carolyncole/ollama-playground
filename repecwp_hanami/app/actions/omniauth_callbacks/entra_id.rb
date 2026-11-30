# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Ported from Rails' standalone `OmniauthCallbacksController`.
    module OmniauthCallbacks
      # `GET /auth/entra_id/callback` — ported from Rails'
      # `OmniauthCallbacksController#entra_id`. Stores the same
      # `{"provider" => ..., "uid" => ...}` shape in the session that
      # {RepecwpHanami::Action#current_user} reads back on every request.
      class EntraId < RepecwpHanami::Action
        include Deps["repos.user_repo"]

        # @param request [Hanami::Action::Request] `env["omniauth.auth"]`
        #   is the `OmniAuth::AuthHash` the OmniAuth middleware set
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          auth_hash = request.env["omniauth.auth"]
          omniauth = {
            "provider" => auth_hash&.provider,
            "uid" => auth_hash&.extra&.raw_info&.unique_name&.partition("@princeton.edu")&.first
          }
          user = user_repo.from_omniauth(omniauth)

          if user
            request.session[:omniauth] = omniauth
            response.flash[:notice] = "Successfully authenticated from your Princeton account."
          else
            response.flash[:notice] = "You are not authorized to manage this application"
          end

          response.redirect_to("/")
        end
      end
    end
  end
end
