# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      class Edit < RepecwpHanami::View
        include Deps["repos.paper_repo", "repos.series_repo"]

        expose :paper do |id:|
          paper_repo.get(id.to_i)
        end

        expose :form_submit, default: "Update Paper"
        expose :form_method, default: "PATCH"
        expose :form_path do |context:, id:|
          context.routes.path(:paper, id:)
        end

        expose :series_options do
          series_repo.all.map { |s| [s.sectionurlid, s.id] }
        end
      end
    end
  end
end
