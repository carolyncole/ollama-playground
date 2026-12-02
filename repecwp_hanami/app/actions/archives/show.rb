# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id` — ported from Rails' `ArchivesController#show`.
      # Public — `authenticate_user!` was skipped for this action in Rails.
      # No-op: the `:id` route param passes through to the view
      # ({Views::Archives::Show}) as plain input via Hanami's auto-render,
      # which fetches the archive itself.
      class Show < RepecwpHanami::Action
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
