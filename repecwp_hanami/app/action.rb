# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "dry/monads"

module RepecwpHanami
  # Base class for all actions. Provides `current_user`/`require_authentication!`, shared by
  # every resource action that needs to port the Rails controllers' auth gating.
  class Action < Hanami::Action
    # Provide `Success` and `Failure` for pattern matching on operation results
    include Dry::Monads[:result]

    include Deps["repos.user_repo"]

    private

    # @param request [Hanami::Action::Request]
    # @return [RepecwpHanami::Structs::User, nil] the signed-in user, or nil if none
    def current_user(request)
      user_id = request.session[:user_id]
      return nil unless user_id

      user_repo.get(user_id)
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
