# auto_register: false
# frozen_string_literal: true

require "hanami/view"

module RepecwpHanami
  # App-wide base class for views (presenters), subclassed under
  # `app/views/<resource>/<action>.rb`. Templates live alongside, under
  # `app/templates/<resource>/<action>.html.erb`.
  class View < Hanami::View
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
