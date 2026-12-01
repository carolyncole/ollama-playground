# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      class Show < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose :series do |id:|
          series_repo.get_with_papers(id.to_i)
        end
      end
    end
  end
end
