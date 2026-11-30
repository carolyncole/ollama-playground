# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/new` — ported from Rails' `ArchivesController#new`.
      # Requires sign-in — the paired view ({Views::Archives::New}) supplies
      # its own blank archive.
      class New < RepecwpHanami::Action
        before :require_authentication

        # No-op — the paired view supplies its own blank archive.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
