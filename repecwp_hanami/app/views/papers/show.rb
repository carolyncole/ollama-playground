# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Ported from the Rails `PapersController#show` + `views/papers/show.html.erb`.
      # Also serves the `:rdf` format (`views/papers/show.rdf.erb`).
      class Show < RepecwpHanami::View
        include Deps["repos.paper_repo"]

        expose(:paper) { |id:| paper_repo.get(id.to_i) }
      end
    end
  end
end
