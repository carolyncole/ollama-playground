# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/new` — ported from Rails' `PapersController#new`.
      # Requires sign-in. The paired view ({Views::Papers::New}) supplies its
      # own blank paper, but `all_series` (the Series dropdown) has no
      # blank/default equivalent — it comes from the repo, same as index.
      class New < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        before :require_authentication

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          response[:all_series] = series_repo.all
        end
      end
    end
  end
end
