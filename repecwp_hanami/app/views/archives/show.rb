# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Presenter for the archive show page. Ported from repecwp's
      # app/views/archives/show.html.erb.
      class Show < RepecwpHanami::View
        expose :archive
        expose :notice
        expose :current_user, layout: true
      end
    end
  end
end
