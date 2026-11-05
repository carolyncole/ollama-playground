# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # POST /papers -- any signed-in user, not specifically an admin.
      class Create < RepecwpHanami::Action
        include Attributes

        before :require_authentication

        # @return [void]
        def handle(request, response)
          paper = Repos::PaperRepo.new.create(paper_attributes(request))
          response.flash[:notice] = "Paper was successfully created."
          response.redirect_to("/papers/#{paper.id}")
        end
      end
    end
  end
end
