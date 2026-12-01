# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      class Edit < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        expose :archive do |id:|
          archive_repo.get(id.to_i)
        end

        expose :form_submit, default: "Update Archive"
        expose :form_method, default: "PATCH"
        expose :form_path do |context:, id:|
          context.routes.path(:archive, id:)
        end
      end
    end
  end
end
