# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module OmniauthCallbacks
      # `GET /auth/entra_id/callback` — the end of the OmniAuth round trip started by posting
      # to `/auth/entra_id` (handled by the `OmniAuth::Builder` middleware, config/app.rb).
      # Ports `OmniauthCallbacksController#entra_id`: looks up the signed-in Princeton account
      # by `provider`/`uid` and, if one exists, stores it in `session[:omniauth]`; otherwise
      # leaves the visitor signed out. Always redirects to the homepage.
      class EntraId < RepecwpHanami::Action
        include Deps["repos.user_repo"]

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          auth = request.env["omniauth.auth"]
          omniauth_hash = {
            "provider" => auth&.provider,
            "uid" => auth&.extra&.raw_info&.unique_name.to_s.partition("@princeton.edu").first
          }
          user = user_repo.from_omniauth(omniauth_hash["provider"], omniauth_hash["uid"])

          # `response.redirect_to` halts the action immediately, so the session must be
          # written *before* calling it, not after (unlike Rails, where `redirect_to` only
          # sets response headers and the session is committed once `handle` returns).
          response.session.clear
          if user
            response.session[:omniauth] = omniauth_hash
            response.flash[:notice] = "Successfully authenticated from your Princeton account."
          else
            response.flash[:notice] = "You are not authorized to manage this application"
          end

          response.redirect_to(routes.path(:root))
        end
      end
    end
  end
end
