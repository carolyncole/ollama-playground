# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Exposes an archive to `app/templates/archives/edit.html.erb`, which
      # only renders the form for an admin `current_user`.
      class Edit < RepecwpHanami::View
        expose :archive
      end
    end
  end
end
