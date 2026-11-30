# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # Immutable read-only entity for a row in the `series` table.
    #
    # Returned by {RepecwpHanami::Repos::SeriesRepo}. Ported from the Rails
    # `Series < ActiveRecord::Base` model. When loaded via
    # {RepecwpHanami::Repos::SeriesRepo#get}/{RepecwpHanami::Repos::SeriesRepo#all},
    # `#papers` holds the combined {RepecwpHanami::Structs::Paper} records for
    # this series (the Rails `has_many :papers` association).
    #
    # @!attribute [r] id
    #   @return [Integer]
    # @!attribute [r] name
    #   @return [String, nil]
    # @!attribute [r] base_url
    #   @return [String, nil]
    # @!attribute [r] papers
    #   @return [Array<RepecwpHanami::Structs::Paper>]
    # @!attribute [r] created_at
    #   @return [Time]
    # @!attribute [r] updated_at
    #   @return [Time]
    class Series < RepecwpHanami::DB::Struct
    end
  end
end
