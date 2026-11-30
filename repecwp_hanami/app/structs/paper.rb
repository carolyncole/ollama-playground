# frozen_string_literal: true

require "faraday"

module RepecwpHanami
  module Structs
    # Immutable read-only entity for a row in the `papers` table.
    #
    # Returned by {RepecwpHanami::Repos::PaperRepo}. Ported from the Rails
    # `Paper < ActiveRecord::Base` model. When loaded via
    # {RepecwpHanami::Repos::PaperRepo#get}/{RepecwpHanami::Repos::PaperRepo#all},
    # `#series` holds the combined {RepecwpHanami::Structs::Series} this
    # paper `belongs_to`.
    #
    # @!attribute [r] id
    #   @return [Integer]
    # @!attribute [r] title
    #   @return [String, nil]
    # @!attribute [r] papernumber
    #   @return [String, nil]
    # @!attribute [r] url
    #   @return [String, nil]
    # @!attribute [r] series_id
    #   @return [Integer, nil]
    # @!attribute [r] series
    #   @return [RepecwpHanami::Structs::Series, nil]
    # @!attribute [r] created_at
    #   @return [Time]
    # @!attribute [r] updated_at
    #   @return [Time]
    class Paper < RepecwpHanami::DB::Struct
      # The public file URL for this paper, built from its series' base URL.
      #
      # Ported from the Rails `Paper#format_file_url` instance method, which
      # looked up the series with a fresh query (`Series.find`); here it
      # reads the already-combined `#series` association instead.
      #
      # @return [String, nil] the file URL, or `nil` if this paper has no series
      def format_file_url
        return if series.nil?

        "#{series.base_url}#{papernumber}"
      end

      # Checks that this paper's `#url` is reachable.
      #
      # Ported from the Rails `Paper#check_url` instance method. Performs a
      # live network request — unlike the rest of this struct, it is not a
      # pure computation over attributes.
      #
      # @return [Faraday::Response, nil] the response, or `nil` if this paper has no url
      def check_url
        Faraday.get(url) unless url.nil?
      end
    end
  end
end
