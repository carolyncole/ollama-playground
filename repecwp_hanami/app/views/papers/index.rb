# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      class Index < RepecwpHanami::View
        include Deps["repos.paper_repo"]

        expose :papers do
          paper_repo.all
        end
      end
    end
  end
end
