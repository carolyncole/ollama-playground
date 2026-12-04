# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#index`. Unlike
      # {RepecwpHanami::Actions::Archives::Index}/{RepecwpHanami::Actions::Series::Index},
      # this one is *not* public -- `PapersController` only skipped
      # authentication for `:show`, not `:index`.
      class Index < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
