# frozen_string_literal: true

require "faraday"

module RepecwpHanami
  module Operations
    module Papers
      # Same contract as the Rails `Paper#check_url` instance method: pings
      # the paper's external URL to confirm it's still reachable.
      class CheckUrl < RepecwpHanami::Operation
        def call(paper)
          return nil if paper.url.nil?

          step fetch(paper.url)
        end

        private

        def fetch(url)
          Success(Faraday.get(url))
        rescue Faraday::Error => e
          Failure(e)
        end
      end
    end
  end
end
