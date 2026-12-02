# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `PATCH /papers/:id` — ported from Rails' `PapersController#update`.
      # See {Create} re: the `:series_id`/`:suppress` type coercion, now
      # declared in the contract below instead of by hand.
      class Update < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # A partial update, same as {Archives::Update} -- nothing beyond
        # `:id` and the `:paper` wrapper itself is `required`, so a
        # request touching just one field is legitimate.
        params do
          required(:id).filled(:integer)
          required(:paper).hash do
            optional(:title).maybe(:string)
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

        # Updates the paper, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   paper's id, `params[:paper]` holds the attributes to change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        def handle(request, response)
          id = request.params[:id]
          paper_repo.update(id, request.params[:paper])
          response.flash[:notice] = "Paper was successfully updated."
          response.redirect_to("/papers/#{id}", status: 303)
        end
      end
    end
  end
end
