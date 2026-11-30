# frozen_string_literal: true

module RepecwpHanami
  module Structs
    # Immutable read-only entity for a row in the `users` table.
    #
    # Returned by {RepecwpHanami::Repos::UserRepo}. Ported from the Rails
    # `User < ActiveRecord::Base` model.
    #
    # @!attribute [r] id
    #   @return [Integer]
    # @!attribute [r] provider
    #   @return [String, nil]
    # @!attribute [r] uid
    #   @return [String, nil]
    # @!attribute [r] role
    #   @return [String, nil]
    # @!attribute [r] created_at
    #   @return [Time]
    # @!attribute [r] updated_at
    #   @return [Time]
    class User < RepecwpHanami::DB::Struct
      # Whether this user has the `admin` role.
      #
      # Ported from the Rails `User#admin?` instance method.
      #
      # @return [Boolean]
      def admin? = role == "admin"

      # @return [String, nil] this user's `uid`
      def to_s = uid
    end
  end
end
