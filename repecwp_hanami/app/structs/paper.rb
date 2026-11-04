# frozen_string_literal: true

require "faraday"

module RepecwpHanami
  module Structs
    # A working paper, optionally attached to a {Series}.
    #
    # `series` is only populated when the repo loaded it via
    # `papers.combine(:series)` (see {RepecwpHanami::Repos::PaperRepo}).
    class Paper < RepecwpHanami::DB::Struct
      # Mirrors `Paper#format_file_url` from the Rails model.
      #
      # @return [String, nil] the series' `base_url` joined with this
      #   paper's `papernumber`, or nil if no series is loaded
      def format_file_url
        return if series.nil?

        "#{series.base_url}#{papernumber}"
      end

      # Mirrors `Paper#check_url` from the Rails model, including its lack
      # of error handling — a network failure raises, same as it did there.
      #
      # @return [Faraday::Response, nil] the GET response, or nil if the
      #   paper has no url
      def check_url
        Faraday.get(url) unless url.nil?
      end
    end
  end
end
