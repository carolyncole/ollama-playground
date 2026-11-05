# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Exposes a paper to `app/templates/papers/edit.html.erb`, which only
      # renders the form (and delete link) for an admin `current_user`.
      # `series_options` populates the series picker, labeled by `sectionurlid`.
      class Edit < RepecwpHanami::View
        expose :paper
        expose :series_options
      end
    end
  end
end
