# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # Ported from the Rails `ArchivesController#create` + its
      # `archive_params` allow-list.
      class Create < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        before :require_authentication

        def handle(request, response)
          archive = archive_repo.create(permit(request.params[:archive], :handle, :name, :maintainer_email, :description, :url))
          response.flash[:notice] = "Archive was successfully created."
          response.redirect_to "/archives/#{archive.id}"
        end
      end
    end
  end
end
