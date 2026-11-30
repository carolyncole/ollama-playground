# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Series` resource, one per action.
    module Series
      # Presenter for the series index page. Ported from repecwp's
      # app/views/series/index.html.erb.
      class Index < RepecwpHanami::View
        expose :series
        expose :notice
        expose :current_user, layout: true
      end
    end
  end
end
