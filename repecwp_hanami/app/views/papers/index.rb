# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Views for the `papers` resource.
    module Papers
      # Exposes every paper to `app/templates/papers/index.html.erb`.
      class Index < RepecwpHanami::View
        expose :papers
      end
    end
  end
end
