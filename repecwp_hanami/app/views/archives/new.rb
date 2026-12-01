# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Archives
      class New < RepecwpHanami::View
        expose :archive, default: {}
        expose :form_submit, default: "Create Archive"
        expose :form_method, default: "POST"
        expose :form_path do |context:|
          context.routes.path(:archives)
        end
      end
    end
  end
end
