# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Presenter for the edit-series form page. Ported from repecwp's
      # app/views/series/edit.html.erb.
      class Edit < RepecwpHanami::View
        expose :series
        expose :current_user, layout: true
      end
    end
  end
end
