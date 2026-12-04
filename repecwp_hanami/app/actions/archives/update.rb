# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # Ported from the Rails `ArchivesController#update` + its
      # `archive_params` allow-list.
      class Update < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        def handle(request, response)
          id = request.params[:id].to_i
          archive_repo.update(id, permit(request.params[:archive], :handle, :name, :maintainer_email, :description, :url))
          response.flash[:notice] = "Archive was successfully updated."
          response.redirect_to "/archives/#{id}"
        end
      end
    end
  end
end
