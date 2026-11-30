# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `PATCH /papers/:id` — ported from Rails' `PapersController#update`.
      # See {Create} re: the `:series_id`/`:suppress` type coercion.
      class Update < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # Updates the paper, then redirects to its show page.
        #
        # @param request [Hanami::Action::Request] `params[:id]` is the
        #   paper's id, `params[:paper]` holds the attributes to change
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        def handle(request, response)
          id = request.params[:id].to_i
          attributes = request.params[:paper].to_h
          attributes[:series_id] = attributes[:series_id].to_i if attributes[:series_id]
          attributes[:suppress] = attributes[:suppress] == "true" if attributes.key?(:suppress)

          paper_repo.update(id, attributes)
          response.flash[:notice] = "Paper was successfully updated."
          response.redirect_to("/papers/#{id}", status: 303)
        end
      end
    end
  end
end
