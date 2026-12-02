# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `DELETE /papers/:id` — ported from Rails' `PapersController#destroy`.
      # Requires sign-in, but not specifically an admin — the index view's
      # Destroy link is not gated behind `admin?` at all.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:id).filled(:integer)
        end

        # Deletes the paper, then redirects to the index.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   paper's id (already coerced to an `Integer`)
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          paper_repo.delete(request.params[:id])
          response.flash[:notice] = "Paper was successfully destroyed."
          response.redirect_to("/papers", status: 303)
        end
      end
    end
  end
end
