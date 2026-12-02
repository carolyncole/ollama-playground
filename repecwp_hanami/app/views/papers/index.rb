# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Paper` resource, one per action.
    module Papers
      # Presenter for the papers index page. Ported from repecwp's
      # app/views/papers/index.html.erb. Unlike archives/series, the
      # Edit/Destroy links here aren't gated behind `admin?` at all —
      # any signed-in user sees and can click them straight from the
      # index. Fetches `papers` directly rather than via
      # `response[:papers]` (see {RepecwpHanami::Views::Archives::Index}).
      class Index < RepecwpHanami::View
        include Deps["repos.paper_repo"]

        # @return [Array<Structs::Paper>]
        expose(:papers) { paper_repo.all }
      end
    end
  end
end
