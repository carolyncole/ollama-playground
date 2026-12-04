# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      # Ported from the Rails `ArchivesController#show` + `archives/show.html.erb`.
      class Show < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose(:archive) { |id:| archive_repo.get(id.to_i) }
      end
    end
  end
end
