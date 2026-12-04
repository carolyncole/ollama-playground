# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Ported from the Rails `PapersController#edit` + `views/papers/edit.html.erb`.
      class Edit < RepecwpHanami::View
        include Deps["repos.paper_repo", "repos.series_repo"]

        expose(:paper) { |id:| paper_repo.get(id.to_i) }
        expose(:all_series) { series_repo.all }
      end
    end
  end
end
