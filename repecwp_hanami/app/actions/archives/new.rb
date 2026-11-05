# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # GET /archives/new -- any signed-in user, not specifically an admin
      # (Rails only checks `authenticate_user!` here, never `admin?`).
      class New < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(_request, _response)
        end
      end
    end
  end
end
