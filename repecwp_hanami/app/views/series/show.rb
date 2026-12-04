# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Ported from the Rails `SeriesController#show` + `series/show.html.erb`.
      class Show < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose(:series) { |id:| series_repo.get(id.to_i) }
      end
    end
  end
end
