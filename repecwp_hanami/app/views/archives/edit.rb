# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Ported from the Rails `ArchivesController#edit` + `archives/edit.html.erb`.
      class Edit < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose(:archive) { |id:| archive_repo.get(id.to_i) }
      end
    end
  end
end
