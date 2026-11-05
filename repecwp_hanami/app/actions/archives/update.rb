# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # PATCH /archives/:id -- any signed-in user, not specifically an
      # admin (see Edit) -- the real Rails controller never checks `admin?`
      # either, so a non-admin who crafts the request by hand can still
      # update an archive even though the UI hides the form from them.
      class Update < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          archive = Repos::ArchiveRepo.new.update(request.params[:id].to_i, archive_attributes(request))
          response.flash[:notice] = "Archive was successfully updated."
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
