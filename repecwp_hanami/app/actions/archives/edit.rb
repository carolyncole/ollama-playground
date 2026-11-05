# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # GET /archives/:id/edit -- any signed-in user can reach this action
      # (Rails checks only `authenticate_user!`); the template itself only
      # renders the form for an admin `current_user`.
      class Edit < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          response[:archive] = Repos::ArchiveRepo.new.get(request.params[:id].to_i)
        end
      end
    end
  end
end
