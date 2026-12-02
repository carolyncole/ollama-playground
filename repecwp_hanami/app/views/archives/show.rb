# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Presenter for the archive show page. Ported from repecwp's
      # app/views/archives/show.html.erb. Fetches the archive directly,
      # keyed off the `:id` route param Hanami's auto-render passes
      # through as plain view input, rather than the action pre-fetching
      # it into `response[:archive]`.
      class Show < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        # @param id [String] the archive's id, from the `:id` route param
        # @return [Structs::Archive]
        # @raise [ROM::TupleCountMismatchError] if no archive has that id
        expose(:archive) { |id:| archive_repo.get(id.to_i) }
      end
    end
  end
end
