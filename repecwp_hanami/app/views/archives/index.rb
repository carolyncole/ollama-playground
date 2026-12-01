# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      class Index < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose :archives do
          archive_repo.all
        end
      end
    end
  end
end
