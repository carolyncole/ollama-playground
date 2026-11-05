# frozen_string_literal: true

module RepecwpHanami
  module Actions
    # Actions for the `papers` resource, ported from
    # `../repecwp`'s `PapersController`.
    module Papers
      # GET /papers -- unlike archives/series, this one *does* require
      # sign-in (Rails: `skip_before_action :authenticate_user!, only:
      # [:show]` -- note `:index` is not in that list). The index's own
      # Edit/Destroy links aren't admin-gated at all, unlike the edit page.
      class Index < RepecwpHanami::Action
        before :require_authentication

        # @return [void]
        def handle(_request, response)
          response[:papers] = Repos::PaperRepo.new.all
        end
      end
    end
  end
end
