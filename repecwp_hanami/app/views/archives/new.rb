# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Presenter for the new-archive form page. Ported from repecwp's
      # app/views/archives/new.html.erb (`@archive = Archive.new`).
      #
      # There's no Hanami equivalent of an unsaved `ActiveRecord` instance —
      # {RepecwpHanami::Structs::Archive} is immutable and backed by a real
      # row, so it can't represent a blank, not-yet-persisted archive. A
      # plain `Struct` with the same readers the `_form` partial needs
      # (all nil) stands in instead.
      class New < RepecwpHanami::View
        # Stand-in for an unsaved archive — same reader interface as
        # {RepecwpHanami::Structs::Archive}, all nil.
        BLANK_ARCHIVE = Struct.new(:id, :handle, :name, :maintainer_email, :description, :url).new

        expose(:archive) { BLANK_ARCHIVE }

        # The `_form` partial (shared with {Edit}) renders a single
        # create-or-update form from these three, rather than inlining
        # Rails' `form_with`-style "is this persisted?" check and its
        # consequences as template logic. `form_method` drives
        # `form_for`'s own `method:` attribute, which builds the
        # `_method`-override hidden field itself (see Hanami's
        # `Helpers::FormHelper::FormBuilder#call`) -- no manual hidden
        # field needed.
        #
        # @return ["post", "patch"]
        expose(:form_method) { |archive| archive.id.nil? ? "post" : "patch" }

        # @return [String]
        expose(:form_action) { |archive| archive.id.nil? ? "/archives" : "/archives/#{archive.id}" }

        # @return [String]
        expose(:submit_label) { |archive| archive.id.nil? ? "Create Archive" : "Update Archive" }
      end
    end
  end
end
