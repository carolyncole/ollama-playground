# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Views for the `archives` resource.
    module Archives
      # Exposes every archive to `app/templates/archives/index.html.erb`.
      class Index < RepecwpHanami::View
        expose :archives
      end
    end
  end
end
