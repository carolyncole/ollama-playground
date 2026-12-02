# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/:id` — ported from Rails' `PapersController#show`.
      # Public — `show` is the one papers action in the Rails
      # `skip_before_action :authenticate_user!` list. No-op otherwise:
      # the view ({Views::Papers::Show}) fetches the paper itself, off
      # the `:id` route param.
      class Show < RepecwpHanami::Action
        # @see RepecwpHanami::Action#reject_invalid_params
        # @see Archives::Show
        params do
          required(:id).filled(:integer)
        end

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
