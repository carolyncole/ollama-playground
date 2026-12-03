# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Ported from the Rails `ArchivesController#index` + `archives/index.html.erb`.
      class Index < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose(:archives) { archive_repo.all }
      end
    end
  end
end
