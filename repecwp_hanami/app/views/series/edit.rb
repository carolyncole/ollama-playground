# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Ported from the Rails `SeriesController#edit` + `series/edit.html.erb`.
      class Edit < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose(:series) { |id:| series_repo.get(id.to_i) }
      end
    end
  end
end
