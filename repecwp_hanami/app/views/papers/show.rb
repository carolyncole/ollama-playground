# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Exposes a paper (with its `series` combined) to
      # `app/templates/papers/show.html.erb`.
      class Show < RepecwpHanami::View
        expose :paper
      end
    end
  end
end
