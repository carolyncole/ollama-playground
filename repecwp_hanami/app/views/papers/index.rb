# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Paper` resource, one per action.
    module Papers
      # Presenter for the papers index page. Ported from repecwp's
      # app/views/papers/index.html.erb. Unlike archives/series, the
      # Edit/Destroy links here aren't gated behind `admin?` at all —
      # any signed-in user sees and can click them straight from the index.
      class Index < RepecwpHanami::View
        expose :papers
        expose :notice
        expose :current_user, layout: true
      end
    end
  end
end
