# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module OmniauthCallbacks
      # Ported from the Rails `OmniauthCallbacksController#entra_id`. Sets
      # the Warden session's user to the matching {Structs::User}'s `uid`
      # (not the full struct -- see the rails-to-hanami skill's §4) instead
      # of the Rails original's plain `session[:omniauth]` hash.
      class EntraId < RepecwpHanami::Action
        include Deps["repos.user_repo"]

        def handle(request, response)
          auth_hash = request.env["omniauth.auth"]
          uid = auth_hash&.extra&.raw_info&.unique_name&.partition("@princeton.edu")&.first
          user = user_repo.from_omniauth("provider" => "entra_id", "uid" => uid)

          if user
            warden_session(request).set_user(user.uid)
            response.flash[:notice] = "Successfully authenticated from your Princeton account."
          else
            response.flash[:notice] = "You are not authorized to manage this application"
          end

          response.redirect_to "/"
        end
      end
    end
  end
end
