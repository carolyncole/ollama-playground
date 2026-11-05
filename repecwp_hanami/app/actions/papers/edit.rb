# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # GET /papers/:id/edit -- any signed-in user can reach this action;
      # the template itself only renders the form (and delete link) for an
      # admin `current_user`. `series_options` populates the series picker.
      class Edit < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(request, response)
          response[:paper] = Repos::PaperRepo.new.get(request.params[:id].to_i)
          response[:series_options] = Repos::SeriesRepo.new.all
        end
      end
    end
  end
end
