# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # Ported from the Rails `ArchivesController#index`. Public -- the
      # Rails controller's `skip_before_action :authenticate_user!, only:
      # [:show, :index]` covered this action.
      #
      # Also serves the legacy `/priarch.rdf` route (`config/routes.rb`'s
      # `get 'priarch', to: 'archives#index', format: true`), which the
      # `Views::Archives::Index` view's `index.rdf.erb` template pairs with.
      class Index < RepecwpHanami::Action
        def handle(request, response)
          response.format = :rdf if request.path.end_with?(".rdf")
        end
      end
    end
  end
end
