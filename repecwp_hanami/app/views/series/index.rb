# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Ported from the Rails `SeriesController#index` + `series/index.html.erb`.
      class Index < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose(:all_series) { series_repo.all }
      end
    end
  end
end
