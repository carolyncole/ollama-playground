# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # GET /series/:id/edit -- any signed-in user can reach this action;
      # the template itself only renders the form for an admin `current_user`.
      class Edit < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          response[:series] = Repos::SeriesRepo.new.get(request.params[:id].to_i)
        end
      end
    end
  end
end
