# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # `POST /papers` — creates a paper from `params[:paper]` and redirects to it. Any
      # signed-in user (not just an admin); redirects guests to the homepage without creating
      # anything. The `Paper` model has no validations, so this never fails.
      class Create < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        append_before :require_authentication!

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          paper = paper_repo.create(request.params[:paper])
          response.flash[:notice] = "Paper was successfully created."
          response.redirect_to(routes.path(:paper, id: paper.id))
        end
      end
    end
  end
end
