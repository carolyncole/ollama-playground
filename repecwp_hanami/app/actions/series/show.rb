# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /series/:id` — ported from Rails' `SeriesController#show`. Public.
      class Show < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        # @param request [Hanami::Action::Request] `params[:id]` is the series' id
        # @param response [Hanami::Action::Response]
        # @return [void]
        # @raise [ROM::TupleCountMismatchError] if no series has that id
        def handle(request, response)
          response[:series] = series_repo.get(request.params[:id].to_i)
          response[:notice] = request.flash[:notice]
        end
      end
    end
  end
end
