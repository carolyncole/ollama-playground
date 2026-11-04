# frozen_string_literal: true

require "faraday"

module RepecwpHanami
  module Structs
    class Paper < RepecwpHanami::DB::Struct
      # Mirrors Paper#format_file_url from the Rails model. Requires the
      # repo to have loaded `series` via `papers.combine(:series)`.
      def format_file_url
        return if series.nil?

        "#{series.base_url}#{papernumber}"
      end

      # Mirrors Paper#check_url from the Rails model, including its lack of
      # error handling — a network failure raises, same as it did there.
      def check_url
        Faraday.get(url) unless url.nil?
      end
    end
  end
end
