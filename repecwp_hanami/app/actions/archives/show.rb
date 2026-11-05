# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # GET /archives/:id -- public, like Index.
      class Show < RepecwpHanami::Action
        # @return [void]
        def handle(request, response)
          response[:archive] = Repos::ArchiveRepo.new.get(request.params[:id].to_i)
        end
      end
    end
  end
end
