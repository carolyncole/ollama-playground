# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id` — shows a single series and its attached papers. Public; no
      # authentication required.
      class Show < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
        end
      end
    end
  end
end
