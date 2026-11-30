# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `POST /papers` — ported from Rails' `PapersController#create`.
      # Requires sign-in, but not specifically an admin.
      class Create < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        # Creates the paper, then redirects to its show page.
        #
        # Unlike Rails/ActiveRecord, ROM does no automatic type coercion on
        # form params — `:series_id` arrives as a `String` and `:suppress`
        # as `"true"`/`"false"` (see the hidden-field fallback in
        # app/templates/papers/_form.html.erb), so both are coerced by hand.
        #
        # @param request [Hanami::Action::Request] `params[:paper]` holds the paper's attributes
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          attributes = request.params[:paper].to_h
          attributes[:series_id] = attributes[:series_id].to_i if attributes[:series_id]
          attributes[:suppress] = attributes[:suppress] == "true" if attributes.key?(:suppress)

          paper = paper_repo.create(attributes)
          response.flash[:notice] = "Paper was successfully created."
          response.redirect_to("/papers/#{paper.id}")
        end
      end
    end
  end
end
