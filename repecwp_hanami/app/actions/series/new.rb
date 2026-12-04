# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # Ported from the Rails `SeriesController#new`. Requires *any*
      # signed-in user, not specifically an admin -- see
      # {RepecwpHanami::Actions::Archives::New}'s comment for why.
      class New < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
