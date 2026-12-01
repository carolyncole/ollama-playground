# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      class Edit < RepecwpHanami::View
        include Deps["repos.series_repo"]

        expose :series do |id:|
          series_repo.get(id.to_i)
        end

        expose :form_submit, default: "Update Series"
        expose :form_method, default: "PATCH"
        expose :form_path do |context:, id:|
          context.routes.path(:series, id:)
        end
      end
    end
  end
end
