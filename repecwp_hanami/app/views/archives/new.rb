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
        expose :current_user, layout: true
      end
    end
  end
end
