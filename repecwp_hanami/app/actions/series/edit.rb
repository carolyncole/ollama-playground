# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id/edit` — the edit-series form. Any signed-in user can reach this page,
      # but the view only renders the form itself for admins (`current_user&.admin?`);
      # redirects guests to the homepage.
      class Edit < RepecwpHanami::Action
        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
        end
      end
    end
  end
end
