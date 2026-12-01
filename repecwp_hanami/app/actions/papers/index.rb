# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers` — lists every paper. Unlike archives/series, this requires sign-in (any
      # user, not just an admin) -- only `show` is public for papers. Redirects guests to the
      # homepage.
      class Index < RepecwpHanami::Action
        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
        end
      end
    end
  end
end
