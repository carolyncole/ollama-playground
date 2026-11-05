# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # DELETE /papers/:id -- any signed-in user, not specifically an admin
      # -- the index's Destroy link isn't gated to admins at all (a real
      # quirk of the Rails source; see app/templates/papers/index.html.erb).
      class Destroy < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          Repos::PaperRepo.new.delete(request.params[:id].to_i)
          response.flash[:notice] = "Paper was successfully destroyed."
          response.redirect_to("/papers")
        end
      end
    end
  end
end
