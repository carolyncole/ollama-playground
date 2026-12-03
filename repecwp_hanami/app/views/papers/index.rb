# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Ported from the Rails `PapersController#index` + `views/papers/index.html.erb`.
      class Index < RepecwpHanami::View
        include Deps["repos.paper_repo"]

        expose(:papers) { paper_repo.all }
      end
    end
  end
end
