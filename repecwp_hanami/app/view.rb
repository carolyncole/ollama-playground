# auto_register: false
# frozen_string_literal: true

require "hanami/view"

module RepecwpHanami
  # Abstract base class for every view in the app.
  #
  # @abstract Subclass under `RepecwpHanami::Views` and add `expose`s; the
  #   paired template is found by naming convention (`Views::Archives::Show`
  #   -> `app/templates/archives/show.html.erb`).
  class View < Hanami::View
    # The signed-in user, if any -- passed to the layout for the RDF Files
    # menu's login/logout link. Every concrete view inherits this; once
    # Warden+OmniAuth auth exists, an action will pass `current_user:`
    # through to `call`. Until then it's always `nil`.
    expose(:current_user, layout: true) { |current_user: nil| current_user }

    # Only the `:html` format renders inside the shared layout (the RDF
    # format templates are plain text, same as Rails' `format.rdf` responses
    # never going through `application.html.erb`). Ported formats pass
    # `layout: false` explicitly instead of relying on this default only
    # when they need to override it.
    def call(format: config.default_format, **input)
      super(format: format, layout: (format == :html && config.layout), **input)
    end
  end
end
