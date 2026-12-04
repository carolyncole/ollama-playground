# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # Ported from the Rails `SeriesController#index`. Public -- same
      # `skip_before_action :authenticate_user!, only: [:show, :index]` as
      # {Show}. Also serves the legacy `/priseri.rdf` route and this app's
      # root path (both `config/routes.rb`'s `root 'series#index'` and its
      # `get 'priseri', to: 'series#index', format: true`).
      class Index < RepecwpHanami::Action
        def handle(request, response)
          response.format = :rdf if request.path.end_with?(".rdf")
        end
      end
    end
  end
end
