# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  # View classes, templates, and the shared {Context}/{Helpers} they render
  # with -- ported from Rails' `app/views/` + `ApplicationHelper`.
  module Views
    # Carries the signed-in user into every template and the shared layout
    # (the menu partial needs it to show Login vs. Logout). Mirrors Rails'
    # `@current_user`, which `ApplicationController#get_current_user!` set
    # from `session[:omniauth]` -- there's no action/session layer yet, so
    # for now callers pass it explicitly: `View.new.call(context:
    # Context.new(current_user: user), ...)`. Defaults to nil (a guest).
    class Context < Hanami::View::Context
      attr_reader :current_user

      def initialize(current_user: nil, **args)
        super(**args)
        @current_user = current_user
      end

      # @api private
      # @return [Context] a copy with the given members merged in, preserving `current_user`
      def with(**args)
        self.class.new(**args, current_user: args.fetch(:current_user, current_user))
      end

      # Overrides `Hanami::View::Context#flash`, which otherwise raises
      # `Hanami::ComponentLoadError` outside a real request -- true for
      # every `spec/views/*_spec.rb`, which render a View directly rather
      # than through an action (see `request?`, added in hanami 2.3). The
      # templates' `<%= flash[:notice] %>` (archives/series/papers
      # index/show) just renders nothing in that case, same as a guest who's
      # never triggered a flash message.
      #
      # @return [Hash, Hanami::Action::Flash]
      def flash
        request? ? super : {}
      end
    end
  end
end
