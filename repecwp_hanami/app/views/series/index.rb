# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      class Index < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose :series do
          series_repo.all
        end
      end
    end
  end
end
