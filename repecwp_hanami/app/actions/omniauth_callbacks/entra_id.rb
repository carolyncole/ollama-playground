# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Ported from `../repecwp`'s `OmniauthCallbacksController`.
    module OmniauthCallbacks
      # GET /auth/entra_id/callback -- by the time this action runs, the
      # OmniAuth::Builder middleware (config/app.rb) has already handled the
      # OAuth2 exchange and set `env["omniauth.auth"]`.
      class EntraId < RepecwpHanami::Action
        # @return [void]
        def handle(request, response)
          auth = request.env["omniauth.auth"]
          uid = auth&.extra&.raw_info&.unique_name.to_s.partition("@princeton.edu").first
          user = Repos::UserRepo.new.from_omniauth("provider" => auth&.provider, "uid" => uid)

          if user
            request.env["warden"].set_user(user.uid)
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
