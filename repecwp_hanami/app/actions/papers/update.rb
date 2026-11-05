# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # PATCH /papers/:id -- any signed-in user, not specifically an admin
      # (see Edit).
      class Update < RepecwpHanami::Action
        include Attributes

        before :require_authentication

        # @return [void]
        def handle(request, response)
          paper = Repos::PaperRepo.new.update(request.params[:id].to_i, paper_attributes(request))
          response.flash[:notice] = "Paper was successfully updated."
          response.redirect_to("/papers/#{paper.id}")
        end
      end
    end
  end
end
