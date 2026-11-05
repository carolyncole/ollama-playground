# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # GET /series/new -- any signed-in user, not specifically an admin.
      class New < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(_request, _response)
        end
      end
    end
  end
end
