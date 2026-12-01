# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series` — lists every series, with its paper count (also the app's root page,
      # matching the Rails app's `root 'series#index'`). Public; no authentication required.
      class Index < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
        end
      end
    end
  end
end
