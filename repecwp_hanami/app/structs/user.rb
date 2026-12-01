# frozen_string_literal: true

module RepecwpHanami
  module Structs
    class User < RepecwpHanami::DB::Struct
      # @return [Boolean] whether this user has the admin role
      def admin?
        role == "admin"
      end
    end
  end
end
