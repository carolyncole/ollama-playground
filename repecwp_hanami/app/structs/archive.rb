# frozen_string_literal: true

module RepecwpHanami
  # Immutable read-only entities returned by repos, one per table.
  module Structs
    # Immutable read-only entity for a row in the `archives` table.
    #
    # Returned by {RepecwpHanami::Repos::ArchiveRepo}. Ported from the Rails
    # `Archive < ActiveRecord::Base` model, which had no custom instance
    # behavior.
    #
    # @!attribute [r] id
    #   @return [Integer]
    # @!attribute [r] handle
    #   @return [String, nil]
    # @!attribute [r] name
    #   @return [String, nil]
    # @!attribute [r] maintainer_email
    #   @return [String, nil]
    # @!attribute [r] description
    #   @return [String, nil]
    # @!attribute [r] url
    #   @return [String, nil]
    # @!attribute [r] created_at
    #   @return [Time]
    # @!attribute [r] updated_at
    #   @return [Time]
    class Archive < RepecwpHanami::DB::Struct
    end
  end
end
