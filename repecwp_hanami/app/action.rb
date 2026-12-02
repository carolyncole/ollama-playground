# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "hanami/action/csrf_protection"
require "dry/monads"
require "securerandom"

module RepecwpHanami
  # Base class for all actions. Provides `current_user`/`require_authentication!`, shared by
  # every resource action that needs to port the Rails controllers' auth gating.
  class Action < Hanami::Action
    # Provide `Success` and `Failure` for pattern matching on operation results
    include Dry::Monads[:result]

    include Deps["repos.user_repo"]

    # Ensures every response has a CSRF token in session, so `csrf_meta_tags` (in the layout)
    # has something to render and the "Login" link's POST (built by the `[data-method]`
    # handler in app.js) has a token to submit -- `OmniAuth.config.request_validation_phase`
    # (config/app.rb) checks it against the very same session key.
    before :ensure_csrf_token

    private

    # @param request [Hanami::Action::Request]
    # @param response [Hanami::Action::Response]
    def ensure_csrf_token(request, response)
      response.session[Hanami::Action::CSRFProtection::CSRF_TOKEN] ||= SecureRandom.urlsafe_base64(32)
    end

    # Ports the Rails app's `ApplicationController#get_current_user!`, which recomputes
    # `@current_user` from `session[:omniauth]` (a `{"provider" => ..., "uid" => ...}` hash,
    # set by `Actions::OmniauthCallbacks::EntraId`) on every request, rather than trusting a
    # stored user id.
    #
    # @param request [Hanami::Action::Request]
    # @return [RepecwpHanami::Structs::User, nil] the signed-in user, or nil if none
    def current_user(request)
      omniauth = request.session[:omniauth]
      return nil unless omniauth

      user_repo.from_omniauth(omniauth["provider"], omniauth["uid"])
    rescue ROM::TupleCountMismatchError
      nil
    end

    # Redirects guests to the homepage. Use as an `append_before` callback, e.g.
    # `append_before :require_authentication!`. Ports the Rails controllers'
    # `before_action :authenticate_user!` (skipped for the public actions).
    #
    # @param request [Hanami::Action::Request]
    # @param response [Hanami::Action::Response]
    def require_authentication!(request, response)
      response.redirect_to("/") unless current_user(request)
    end
  end
end
