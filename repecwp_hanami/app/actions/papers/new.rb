# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Papers
      # GET /papers/new -- any signed-in user, not specifically an admin.
      # `series_options` populates the series picker (see
      # `Views::Papers::New`/`app/templates/papers/_form.html.erb`).
      class New < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(_request, response)
          response[:series_options] = Repos::SeriesRepo.new.all
        end
      end
    end
  end
end
