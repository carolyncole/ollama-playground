# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module OmniauthCallbacks
      # Ported from the rails-to-hanami skill's §4: `OmniAuth::FailureEndpoint`
      # redirects here (`/auth/failure`) by default on any strategy failure
      # (a provider timeout, a rejected login). The Rails app never needed
      # this route itself -- Devise/OmniAuth's failure handling is standard
      # across both, and a bare `hanami new` app has no route here at all,
      # so without it the redirect just 404s.
      class Failure < RepecwpHanami::Action
        def handle(request, response)
          response.flash[:notice] = "Could not authenticate you: \"#{request.params[:message]}\"."
          response.redirect_to "/"
        end
      end
    end
  end
end
