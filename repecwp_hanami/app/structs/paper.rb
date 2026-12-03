# frozen_string_literal: true

module RepecwpHanami
  module Structs
    class Paper < RepecwpHanami::DB::Struct
      def format_file_url
        return if series.nil?

        "#{series.base_url}#{papernumber}"
      end
    end
  end
end
