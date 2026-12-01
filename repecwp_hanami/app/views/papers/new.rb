# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      class New < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose :paper, default: {}
        expose :form_submit, default: "Create Paper"
        expose :form_method, default: "POST"
        expose :form_path do |context:|
          context.routes.path(:papers)
        end

        expose :series_options do
          series_repo.all.map { |s| [s.sectionurlid, s.id] }
        end
      end
    end
  end
end
