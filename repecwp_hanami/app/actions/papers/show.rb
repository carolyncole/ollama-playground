# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#show`. Public -- `:show`
      # was the one action `skip_before_action :authenticate_user!` covered.
      class Show < RepecwpHanami::Action
      end
    end
  end
end
