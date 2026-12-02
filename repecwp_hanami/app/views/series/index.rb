# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Series` resource, one per action.
    module Series
      # Presenter for the series index page. Ported from repecwp's
      # app/views/series/index.html.erb. Fetches `series` directly rather
      # than via `response[:series]` (see
      # {RepecwpHanami::Views::Archives::Index}).
      class Index < RepecwpHanami::View
        include Deps["repos.series_repo"]

        # @return [Array<Structs::Series>]
        expose(:series) { series_repo.all }
      end
    end
  end
end
