# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # GET /series/:id -- public. `papers` is its own exposure, matching
      # `Views::Series::Show` (see {Repos::PaperRepo#for_series}).
      class Show < RepecwpHanami::Action
        # @return [void]
        def handle(request, response)
          series_id = request.params[:id].to_i
          response[:series] = Repos::SeriesRepo.new.get(series_id)
          response[:papers] = Repos::PaperRepo.new.for_series(series_id)
        end
      end
    end
  end
end
