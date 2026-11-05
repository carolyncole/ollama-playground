# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `series` resource, ported from
    # `../repecwp`'s `SeriesController`.
    module Series
      # GET /series -- public. Also the app's root (config/routes.rb), like
      # Rails' `root 'series#index'`.
      class Index < RepecwpHanami::Action
        # @return [void]
        def handle(_request, response)
          response[:series] = Repos::SeriesRepo.new.all
        end
      end
    end
  end
end
