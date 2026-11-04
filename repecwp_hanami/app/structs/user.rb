# frozen_string_literal: true

module RepecwpHanami
  module Structs
    class User < RepecwpHanami::DB::Struct
      def admin? = role == "admin"

      def to_s = uid
    end
  end
end
