# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # Ported from the Rails `ArchivesController#edit`. Same
      # any-signed-in-user requirement as {New} -- the request isn't
      # blocked for a non-admin, only the form (the view gates that itself).
      class Edit < RepecwpHanami::Action
        before :require_authentication
      end
    end
  end
end
