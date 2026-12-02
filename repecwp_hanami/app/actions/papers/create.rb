# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `POST /papers` — ported from Rails' `PapersController#create`.
      # Requires sign-in, but not specifically an admin.
      class Create < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # Only `:title` is required (a paper's identity) -- `:series_id`
        # is deliberately optional, same as the DB's own nullable FK: an
        # unaffiliated paper is a valid state here, not an error.
        #
        # `:series_id`/`:suppress` previously needed manual coercion in
        # `handle` below (ROM does no automatic type casting the way
        # ActiveRecord does) -- `.maybe(:integer)`/`.maybe(:bool)` now do
        # that declaratively instead: dry-schema's `params` coercion turns
        # `"3"` into `3` and `"true"`/`"false"` into `true`/`false` itself
        # (see the hidden-field fallback in
        # app/templates/papers/_form.html.erb for why `:suppress` is
        # always one of those two strings, never absent).
        #
        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:paper).hash do
            required(:title).filled(:string)
            optional(:author1first).maybe(:string)
            optional(:author1mid).maybe(:string)
            optional(:author1last).maybe(:string)
            optional(:author1workplace).maybe(:string)
            optional(:author2first).maybe(:string)
            optional(:author2mid).maybe(:string)
            optional(:author2last).maybe(:string)
            optional(:author2workplace).maybe(:string)
            optional(:author3first).maybe(:string)
            optional(:author3mid).maybe(:string)
            optional(:author3last).maybe(:string)
            optional(:author3workplace).maybe(:string)
            optional(:author4first).maybe(:string)
            optional(:author4mid).maybe(:string)
            optional(:author4last).maybe(:string)
            optional(:author4workplace).maybe(:string)
            optional(:author5first).maybe(:string)
            optional(:author5mid).maybe(:string)
            optional(:author5last).maybe(:string)
            optional(:author5workplace).maybe(:string)
            optional(:abstract).maybe(:string)
            optional(:creationdate).maybe(:string)
            optional(:sectionurlid).maybe(:string)
            optional(:papernumber).maybe(:string)
            optional(:url).maybe(:string)
            optional(:filefunction).maybe(:string)
            optional(:jel).maybe(:string)
            optional(:keywords).maybe(:string)
            optional(:suppress).maybe(:bool)
            optional(:series_id).maybe(:integer)
          end
        end

        # Creates the paper, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:paper]` holds
        #   the paper's already-validated and type-coerced attributes
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          paper = paper_repo.create(request.params[:paper])
          response.flash[:notice] = "Paper was successfully created."
          response.redirect_to("/papers/#{paper.id}")
        end
      end
    end
  end
end
