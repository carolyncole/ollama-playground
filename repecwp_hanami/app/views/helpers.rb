# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Pure, side-effect-free helpers available to every template. Don't put
    # repo/DB lookups here — that belongs in a View's `expose`, not the
    # shared context (see the rails-to-hanami skill, layer-mapping.md §7).
    module Helpers
      # The token `OmniAuth::AuthenticityTokenProtection` (part of every
      # OmniAuth 2.x strategy's request phase, enabled by default) requires
      # on any non-GET request to `/auth/:provider` — the same per-session,
      # per-form check Rails' CSRF protection does, just OmniAuth's own
      # copy of it rather than a Rails-integrated one. A plain `<a
      # data-method="post">` login link (no Rails/`omniauth-rails_csrf_
      # protection`-style automatic token injection here) POSTs with no
      # token at all and is unconditionally denied — this is what must be
      # embedded in the Login link's href for `POST /auth/entra_id` to
      # pass that check instead of raising `OmniAuth::AuthenticityError`.
      #
      # Generated via the plain `Rack::Protection::AuthenticityToken` class
      # method rather than `OmniAuth::AuthenticityTokenProtection.token`
      # (which it inherits): that inherited method calls `new(nil)`, and
      # `AuthenticityTokenProtection`'s own `#initialize(options = {})`
      # treats that lone positional arg as `options`, not `app` --
      # `super(nil, nil)` then crashes merging `nil` into the default
      # options. `AuthenticityTokenProtection` doesn't override `key`/
      # `authenticity_param`, so a token built this way is identical to
      # the one its `#accepts?` check (inherited unchanged from
      # `Rack::Protection::AuthenticityToken`) validates against.
      #
      # @param path [String] the `/auth/:provider` path this token is for
      # @param verb [Symbol] the HTTP method the form will use
      # @param session [Hash] defaults to the bare `session` this module's
      #   including class resolves (e.g. a template's `Scope`, which
      #   delegates it to `Context`); pass explicitly from callers, such as
      #   a {RepecwpHanami::View} exposure, that don't themselves resolve
      #   `session`
      # @return [String] the masked, per-session, per-form token
      def omniauth_authenticity_token(path, verb: :post, session: self.session)
        Rack::Protection::AuthenticityToken.token(session, path:, method: verb)
      end

      # A boolean HTML attribute (`checked`, `selected`, `disabled`, ...),
      # rendered only when `condition` is true. Ported from Rails' own
      # `checked: ...`/`selected: ...` form-builder options — hand-rolled
      # here since app/templates/papers/_form.html.erb builds its
      # `<input>`/`<option>` tags directly rather than through a form
      # builder.
      #
      # @param attr_name [String]
      # @param condition [Boolean]
      # @return [String, nil]
      def html_boolean_attr(attr_name, condition)
        attr_name if condition
      end

      # Whether `series` is the one already assigned to `paper`, for the
      # Series `<select>` in app/templates/papers/_form.html.erb.
      #
      # @param series [Structs::Series]
      # @param paper [Structs::Paper]
      # @return [Boolean]
      def selected_series?(series, paper)
        series.id == paper.series_id
      end
    end
  end
end
