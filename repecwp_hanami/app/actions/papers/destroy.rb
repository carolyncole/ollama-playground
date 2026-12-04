# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # Ported from the Rails `PapersController#destroy`. Any signed-in
      # user can destroy a paper straight from the index -- this isn't
      # admin-gated, unlike the edit page's form.
      class Destroy < RepecwpHanami::Action
        include Deps["repos.paper_repo"]

        before :require_authentication

        def handle(request, response)
          paper_repo.delete(request.params[:id].to_i)
          response.flash[:notice] = "Paper was successfully destroyed."
          response.redirect_to "/papers"
        end
      end
    end
  end
end
