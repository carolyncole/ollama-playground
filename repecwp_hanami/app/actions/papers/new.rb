# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#new`. Requires *any*
      # signed-in user, not specifically an admin.
      class New < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
