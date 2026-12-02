# auto_register: false
# frozen_string_literal: true

require "hanami/view"

module RepecwpHanami
  # App-wide base class for views (presenters), subclassed under
  # `app/views/<resource>/<action>.rb`. Templates live alongside, under
  # `app/templates/<resource>/<action>.html.erb`.
  class View < Hanami::View
    include Deps["repos.user_repo"]
    include RepecwpHanami::Views::Helpers

    # Every page needs this (the "Login"/"Logout <uid>" link, admin-gated
    # "Add New ..." links), so it's defined once here rather than
    # re-declared on every subclass. Computed independently of
    # {RepecwpHanami::Action#current_user} — that one feeds
    # `require_authentication`'s redirect decision and is never exposed
    # to a view; this one feeds display and is never consulted for
    # authorization. Same session key, same repo lookup, computed twice
    # per gated request — a deliberate tradeoff for keeping "is this
    # request allowed?" (the action's job) and "what does this page show
    # this user?" (the view's job) fully independent of each other.
    #
    # No template reads this directly (hence no `layout: true` — only
    # {#admin?} and {#login_menu_item}, both derived from it, need to
    # reach the layout's own separate rendering scope).
    #
    # @return [Structs::User, nil]
    expose :current_user do |context:|
      omniauth = context.session[:omniauth]
      omniauth ? user_repo.from_omniauth(omniauth) : nil
    end

    # Ported from Rails' flash `notice`, read directly from the Context
    # (`Hanami::Extensions::View::Context#flash` reads `request.flash`)
    # rather than an action passing `request.flash[:notice]` through
    # `response[:notice]` — every template that renders a `notice` div
    # needs this, not just the ones an action happens to populate it for.
    #
    # @return [String, nil]
    expose :notice do |context:|
      context.flash[:notice]
    end

    # Every resource's index/show/edit template guards its admin-only
    # links (`Add New ...`, `Edit ...`) on `current_user&.admin?` — pulled
    # out here, once, rather than repeating that nil-safe method call in
    # eight separate templates.
    #
    # @return [Boolean]
    expose :"admin?" do |current_user|
      current_user&.admin? || false
    end

    # The "RDF Files" nav menu's one stateful entry (ported from
    # app/templates/shared/_menu.html.erb, rendered via the layout on
    # every page): "Login" when signed out, "Logout <uid>" when signed
    # in. Pulled out of the template entirely — `_menu.html.erb` no
    # longer branches on `current_user` at all, just interpolates these
    # three values. `method` is always present (`nil` for the signed-in
    # case), so the template never has to conditionally include it
    # either — Vue simply omits a `null`-bound attribute.
    #
    # No CSRF token on this href (contrast an earlier version of this
    # exposure, which embedded a per-form token in the query string) — see
    # {#csrf_meta_token} below; the layout's click handler attaches it to
    # every generated form, this link included.
    #
    # @return [Hash{name: String, href: String, method: String, nil => nil}]
    expose :login_menu_item, layout: true do |current_user|
      if current_user
        {name: "Logout #{current_user.uid}", href: "/logout", method: nil}
      else
        {name: "Login", href: "/auth/entra_id", method: "post"}
      end
    end

    # The page-wide CSRF token, rendered once into a `<meta
    # name="csrf-token">` tag (app/templates/layouts/app.html.erb) and read
    # from there by the click handler for every `data-method` link it
    # resubmits as a POST — the same meta-tag-plus-rails-ujs shape a real
    # Rails app uses, rather than a token baked into one specific link's
    # href. A global token (no `path`/`verb` scoping — see
    # {RepecwpHanami::Views::Helpers#omniauth_authenticity_token}) so it's
    # valid for any POST, not just `/auth/entra_id`.
    #
    # @return [String]
    expose :csrf_meta_token, layout: true do |context:|
      omniauth_authenticity_token(session: context.session)
    end

    # Ported from the rails-to-hanami skill's jbuilder/JSON pattern (§6),
    # generalized to any non-HTML format: disables the HTML layout so a
    # plain-text format (e.g. the ReDIF `:rdf` format -- see
    # app/actions/archives/index.rb) renders just its own template, with
    # no `<html>`/`<lux-*>` wrapper around it.
    def call(format: :html, **options)
      format == :html ? super : super(**options, format:, layout: nil)
    end
  end
end
