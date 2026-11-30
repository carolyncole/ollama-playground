# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Presenter for the edit-paper form page. Ported from repecwp's
      # app/views/papers/edit.html.erb. See {Papers::New} re: `all_series`.
      class Edit < RepecwpHanami::View
        expose :paper
        expose :all_series
        expose :current_user, layout: true
      end
    end
  end
end
