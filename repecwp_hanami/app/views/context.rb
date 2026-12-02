# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  module Views
    class Context < Hanami::View::Context
      include Deps["repos.user_repo"]

      # @return [RepecwpHanami::Structs::User, nil] the signed-in user, or nil if none
      #
      # A per-view `expose` isn't enough here: nested partial renders that pass any locals
      # of their own (e.g. a layout rendering a menu partial) get a fresh scope that only
      # carries those locals, dropping other exposures. Context methods, unlike exposures,
      # stay reachable from every template and partial in the render tree.
      def current_user
        omniauth = session[:omniauth]
        return nil unless omniauth

        user_repo.from_omniauth(omniauth["provider"], omniauth["uid"])
      rescue ROM::TupleCountMismatchError
        nil
      end
    end
  end
end
