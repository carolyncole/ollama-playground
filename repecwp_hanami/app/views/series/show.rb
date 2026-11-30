# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Presenter for the series show page. Ported from repecwp's
      # app/views/series/show.html.erb.
      class Show < RepecwpHanami::View
        expose :series
        expose :notice
        expose :current_user, layout: true
      end
    end
  end
end
