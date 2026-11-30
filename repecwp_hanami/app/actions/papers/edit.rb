# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `GET /papers/:id/edit` — ported from Rails' `PapersController#edit`.
      # Requires sign-in; the request itself isn't admin-gated, only
      # whether the paired view ({Views::Papers::Edit}) renders the form.
      class Edit < RepecwpHanami::Action
        include Deps["repos.paper_repo", "repos.series_repo"]

        before :require_authentication

        # @param request [Hanami::Action::Request] `params[:id]` is the paper's id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        def handle(request, response)
          response[:paper] = paper_repo.get(request.params[:id].to_i)
          response[:all_series] = series_repo.all
        end
      end
    end
  end
end
