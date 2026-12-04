# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # Ported from the Rails `ArchivesController#new`. Requires *any*
      # signed-in user, not specifically an admin -- the Rails
      # `ApplicationController#authenticate_user!` `before_action` applied
      # here with no admin check (`@current_user&.admin?` in the view only
      # toggles which links/forms render).
      class New < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
