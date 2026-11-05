# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Renders a blank paper form via `app/templates/papers/new.html.erb`.
      # `series_options` populates the series picker, labeled by `sectionurlid`.
      class New < RepecwpHanami::View
        expose :series_options
      end
    end
  end
end
