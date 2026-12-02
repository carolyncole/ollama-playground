# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "dry/monads"

module RepecwpHanami
  # App-wide base class for HTTP actions, subclassed under
  # `app/actions/<resource>/<verb>.rb`.
  #
  # Ported from Rails' `ApplicationController`. That controller used
  # `before_action :get_current_user!` / `before_action :authenticate_user!`
  # (the latter skipped per-action via `skip_before_action ..., only: [...]`).
  # Hanami has no filter inheritance to skip — `current_user` always runs
  # (`require_authentication` needs it on every gated action), but
  # `require_authentication` itself is opt-in: only the actions that need
  # it add `before :require_authentication`.
  #
  # Display of the current user (the nav bar, admin-gated links) is a
  # *separate* concern from this authentication gate, and lives entirely
  # in the view layer now — see `RepecwpHanami::View`'s own `:current_user`
  # exposure, computed independently from the view's own session access.
  # This hook still stores its own copy in `response[:current_user]`
  # (Hanami::Action instances are frozen, so there's no ivar to stash it
  # in instead), purely so `require_authentication` has something to
  # redirect on — but no view ever reads that key back out: each defines
  # its own `:current_user` exposure, which simply ignores an unrelated
  # `current_user` input key it never declared a parameter for.
  class Action < Hanami::Action
    include Dry::Monads[:result]
    include Deps["repos.user_repo"]

    before :current_user
    before :reject_invalid_params

    # Ported from Rails' `ApplicationController#get_current_user!`. Reads
    # the same `session[:omniauth]` shape the real
    # `OmniauthCallbacksController#entra_id` writes.
    #
    # @param request [Hanami::Action::Request]
    # @param response [Hanami::Action::Response]
    # @return [void]
    def current_user(request, response)
      omniauth = request.session[:omniauth]
      response[:current_user] = omniauth ? user_repo.from_omniauth(omniauth) : nil
    end

    # Enforces whatever `params do ... end` contract a subclass declared
    # (see e.g. {Actions::Archives::Create}) before `handle` ever runs --
    # replaces each action hand-coercing/trusting its own params. A no-op
    # for actions with no contract (`request.params.errors` is always
    # empty then, so `valid?` is always true) or when a contract's own
    # params are already valid, in which case `handle` runs exactly as
    # before, now with `request.params` already coerced to the declared
    # types (no more manual `.to_i`/`== "true"` in the action body).
    #
    # @param request [Hanami::Action::Request]
    # @param response [Hanami::Action::Response]
    # @return [void]
    def reject_invalid_params(request, response)
      return if request.params.valid?

      halt 422, request.params.error_messages.join(", ")
    end

    # Ported from Rails' `ApplicationController#authenticate_user!`.
    #
    # @param request [Hanami::Action::Request]
    # @param response [Hanami::Action::Response]
    # @return [void]
    def require_authentication(request, response)
      response.redirect_to("/") unless response[:current_user]
    end
  end
end
