# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # GET /papers/:id -- public (unlike Index).
      class Show < RepecwpHanami::Action
        # @return [void]
        def handle(request, response)
          response[:paper] = Repos::PaperRepo.new.get(request.params[:id].to_i)
        end
      end
    end
  end
end
