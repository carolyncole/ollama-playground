# frozen_string_literal: true

require "faraday"

module RepecwpHanami
  # Namespace for the app's operations — fallible business logic, grouped
  # by the resource it acts on.
  module Operations
    # Operations for {Structs::Paper}.
    module Papers
      # Pings a paper's external URL to confirm it's still reachable.
      #
      # Same contract as the Rails `Paper#check_url` instance method, but
      # fallible failures (a request error) come back as a `Failure` instead
      # of raising.
      class CheckUrl < RepecwpHanami::Operation
        # @param paper [Structs::Paper]
        # @return [Dry::Monads::Result::Success(Faraday::Response), Dry::Monads::Result::Success(nil)]
        #   on success (including when the paper has no `url` to check)
        # @return [Dry::Monads::Result::Failure(Faraday::Error)] if the request itself fails
        def call(paper)
          return nil if paper.url.nil?

          step fetch(paper.url)
        end

        private

        # @param url [String]
        # @return [Dry::Monads::Result::Success(Faraday::Response), Dry::Monads::Result::Failure(Faraday::Error)]
        def fetch(url)
          Success(Faraday.get(url))
        rescue Faraday::Error => e
          Failure(e)
        end
      end
    end
  end
end
