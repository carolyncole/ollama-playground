# auto_register: false
# frozen_string_literal: true

require "hanami/action"

module RepecwpHanami
  # Abstract base class for every action in the app.
  #
  # Ported from the Rails `ApplicationController`'s `get_current_user!`/
  # `authenticate_user!` `before_action`s -- see the rails-to-hanami skill's
  # layer-mapping §3/§4. `current_user` runs for every request; actions that
  # need to require sign-in (every action the Rails app's
  # `skip_before_action :authenticate_user!` did *not* cover) add
  # `before :require_authentication` themselves.
  class Action < Hanami::Action
    include Deps["repos.user_repo"]

    before :current_user

    # Looks the signed-in user up exactly once per request, from the Warden
    # session's stored `uid` -- never from the view layer (see the skill's
    # "mistake to skip" note in §4).
    #
    # Always sets the exposure, even to `nil` for a guest -- unlike a plain
    # Hash, `Hanami::Action::Response#[]` is a `Hash#fetch` with no default,
    # so `response[:current_user]` raises `KeyError` for a guest if this
    # left the key unset instead of explicitly `nil`.
    #
    # @return [void]
    def current_user(request, response)
      uid = warden_session(request)&.user
      response[:current_user] = uid ? user_repo.find_by_uid(uid) : nil
    end

    # Ported from the Rails `ApplicationController#authenticate_user!`,
    # which redirected to `/` (not a login page -- this app has no local
    # login form, only SSO).
    #
    # @return [void]
    def require_authentication(request, response)
      response.redirect_to "/" unless response[:current_user]
    end

    # @return [Warden::Proxy, nil]
    def warden_session(request) = request.env["warden"]

    # `Hanami::Action::Response#render` never forwards `response.format` to
    # the view's `call(format:, ...)` -- it only merges `view_options`,
    # exposures, and params (see hanami's `Extensions::Action#view_input`).
    # Without this, an action that explicitly sets `response.format = :rdf`
    # would still render as `config.default_format` (:html), silently using
    # the wrong template and the wrong layout decision in
    # {RepecwpHanami::View#call}.
    #
    # Only forwards a concrete, non-default format -- most requests never
    # call `response.format=` at all, and `response.format` then falls back
    # to deriving one from `content_type`, which resolves to `:all` (not
    # `:html`) for a plain request with no explicit `Accept` negotiation.
    # Forwarding that unconditionally broke every other view with a
    # `Hanami::View::TemplateNotFoundError` for format `all`.
    #
    # @return [Hash]
    def view_options(request, response)
      format = response.format
      format && format != :all ? super.merge(format: format) : super
    end

    # Rails' strong-params allow-list (`params.require(:x).permit(...)`),
    # by hand -- there's no `dry-validation` schema in front of these
    # actions (see the skill's §16: the Rails app had zero presence
    # validations to port, so there's nothing to enforce beyond the
    # allow-list itself).
    #
    # @param hash [Hash, nil] the nested params hash (e.g. `request.params[:archive]`)
    # @param keys [Array<Symbol>] the permitted keys
    # @return [Hash] only the permitted keys, symbolized
    def permit(hash, *keys)
      (hash || {}).to_h.transform_keys(&:to_sym).slice(*keys)
    end
  end
end
