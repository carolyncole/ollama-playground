# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # POST /archives -- any signed-in user, not specifically an admin.
      class Create < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          archive = Repos::ArchiveRepo.new.create(archive_attributes(request))
          response.flash[:notice] = "Archive was successfully created."
          response.redirect_to("/archives/#{archive.id}")
        end

        private

        # @param request [Hanami::Action::Request]
        # @return [Hash] permitted `archive` attributes
        def archive_attributes(request)
          request.params[:archive].to_h.slice(:handle, :name, :maintainer_email, :description, :url)
        end
      end
    end
  end
end
