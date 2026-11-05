# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Exposes a series to `app/templates/series/edit.html.erb`, which only
      # renders the form for an admin `current_user`.
      class Edit < RepecwpHanami::View
        expose :series
      end
    end
  end
end
