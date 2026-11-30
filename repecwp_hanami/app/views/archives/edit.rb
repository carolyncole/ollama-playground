# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Presenter for the edit-archive form page. Ported from repecwp's
      # app/views/archives/edit.html.erb.
      class Edit < RepecwpHanami::View
        expose :archive
        expose :current_user, layout: true
      end
    end
  end
end
