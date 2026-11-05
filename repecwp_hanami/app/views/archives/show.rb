# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Exposes a single archive to `app/templates/archives/show.html.erb`.
      class Show < RepecwpHanami::View
        expose :archive
      end
    end
  end
end
