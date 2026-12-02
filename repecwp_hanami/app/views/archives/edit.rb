# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Presenter for the edit-archive form page. Ported from repecwp's
      # app/views/archives/edit.html.erb. See {Show} re: fetching the
      # archive directly off the `:id` route param.
      class Edit < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        # @param id [String] the archive's id, from the `:id` route param
        # @return [Structs::Archive]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        expose(:archive) { |id:| archive_repo.get(id.to_i) }

        # See {New} re: these three — always `true`/the update path here,
        # since an archive reaching this view is by definition persisted.
        #
        # @return [Boolean]
        expose(:"persisted?") { true }

        # @return [String]
        expose(:form_action) { |archive| "/archives/#{archive.id}" }

        # @return [String]
        expose(:submit_label) { "Update Archive" }
      end
    end
  end
end
