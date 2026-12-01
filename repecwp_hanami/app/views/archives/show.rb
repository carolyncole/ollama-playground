# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      class Show < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose :archive do |id:|
          archive_repo.get(id.to_i)
        end
      end
    end
  end
end
