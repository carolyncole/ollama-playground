# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # A single working paper, returned by {Repos::PaperRepo} combined with
    # its {Series}.
    class Paper < RepecwpHanami::DB::Struct
      # The paper's full-text URL on its series' site.
      #
      # Ported from the Rails `Paper#format_file_url` instance method.
      #
      # @return [String, nil] `series.base_url` followed by `papernumber`,
      #   or `nil` if the paper has no series
      def format_file_url
        return if series.nil?

        "#{series.base_url}#{papernumber}"
      end
    end
  end
end
