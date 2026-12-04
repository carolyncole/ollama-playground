# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # Ported from the Rails `SeriesController#edit`. Same
      # any-signed-in-user requirement as {New}.
      class Edit < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
