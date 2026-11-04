# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # A user authenticated via OmniAuth (see
    # {RepecwpHanami::Repos::UserRepo#from_omniauth}).
    class User < RepecwpHanami::DB::Struct
      # Mirrors `User#admin?` from the Rails model.
      #
      # @return [Boolean] true if this user's role is `"admin"`
      def admin? = role == "admin"

      # Mirrors `User#to_s` from the Rails model.
      #
      # @return [String] the user's uid
      def to_s = uid
    end
  end
end
