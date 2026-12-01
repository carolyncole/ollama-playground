# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      class New < RepecwpHanami::View
        expose :series, default: {}
        expose :form_submit, default: "Create Series"
        expose :form_method, default: "POST"
        expose :form_path do |context:|
          context.routes.path(:series_index)
        end
      end
    end
  end
end
