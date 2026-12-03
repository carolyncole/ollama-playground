# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # A single user account, returned by {Repos::UserRepo}.
    class User < RepecwpHanami::DB::Struct
      # Ported from the Rails `User#admin?` instance method.
      #
      # @return [Boolean] `true` if the user's `role` is `"admin"`
      def admin? = role == "admin"

      # Ported from the Rails `User#to_s` instance method.
      #
      # @return [String] the user's `uid`
      def to_s = uid
    end
  end
end
