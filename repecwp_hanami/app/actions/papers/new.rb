# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/new` — the new-paper form. Any signed-in user (not just an admin);
      # redirects guests to the homepage.
      class New < RepecwpHanami::Action
        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
        end
      end
    end
  end
end
