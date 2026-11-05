# auto_register: false
# frozen_string_literal: true

require "hanami/action"
require "dry/monads"

module RepecwpHanami
  # @abstract Base class for every action in `app/actions/`.
  class Action < Hanami::Action
    # Provide `Success` and `Failure` for pattern matching on operation results
    include Dry::Monads[:result]

    private

    # Threads the signed-in user into the paired view's {Views::Context} on
    # every render, mirroring Rails' `@current_user` (set once per request by
    # `ApplicationController#get_current_user!`, never re-looked-up by the
    # view layer -- see layer-mapping.md §4's "mistake to skip, not repeat").
    #
    # @api private
    def view_context_options(request, response)
      super.merge(current_user: current_user(request))
    end

    # @param request [Hanami::Action::Request]
    # @return [RepecwpHanami::Structs::User, nil] the signed-in user, or nil
    #   for a guest. Warden (config/app.rb) stores only the uid in the
    #   session -- see {Repos::UserRepo#find_by_uid} -- not a full user
    #   record, the same way `login_as user.uid` logs a spec in by uid alone.
    def current_user(request)
      uid = request.env["warden"]&.user
      Repos::UserRepo.new.find_by_uid(uid) if uid
    end

    # Mirrors `ApplicationController#authenticate_user!`: redirect a guest to
    # the homepage instead of rendering. Rails checks only "signed in?" here,
    # never `admin?` -- admin-only UI (forms, links) is a template-level
    # concern instead (every `current_user&.admin?` check in
    # `app/templates/**/*.html.erb`), not an action-level one. Register with
    # `before :require_authentication` on whichever actions Rails gated the
    # same way (new/create/edit/update, and papers' index).
    def require_authentication(request, response)
      response.redirect_to("/") if current_user(request).nil?
    end
  end
end
