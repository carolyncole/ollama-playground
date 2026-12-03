# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Ported from the Rails `ArchivesController#new` + `archives/new.html.erb`.
      class New < RepecwpHanami::View
        # Rails renders against `Archive.new` -- an unsaved instance with every
        # attribute `nil`. A repo-backed struct can't represent that (it's
        # immutable and only ever comes from a real row), so this is a plain
        # stand-in with the same reader interface the `_form` partial needs.
        BlankArchive = Struct.new(:id, :handle, :name, :maintainer_email, :description, :url)

        expose(:archive) { BlankArchive.new }
      end
    end
  end
end
