# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Presenter for the series show page. Ported from repecwp's
      # app/views/series/show.html.erb. Fetches the series directly,
      # keyed off the `:id` route param (see
      # {RepecwpHanami::Views::Archives::Show}).
      class Show < RepecwpHanami::View
        include Deps["repos.series_repo"]

        # @param id [String] the series' id, from the `:id` route param
        # @return [Structs::Series]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        expose(:series) { |id:| series_repo.get(id.to_i) }
      end
    end
  end
end
