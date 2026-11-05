# frozen_string_literal: true

module RepecwpHanami
  # One class per controller action, ported from `../repecwp`'s
  # `app/controllers/*.rb` (layer-mapping.md §3).
  module Actions
    # Actions for the `archives` resource, ported from
    # `../repecwp`'s `ArchivesController`.
    module Archives
      # GET /archives -- public (Rails: `skip_before_action :authenticate_user!,
      # only: [:show, :index]`). The "Add New Archive"/"Edit" links are gated
      # to admins at the template level, not here (see
      # app/templates/archives/index.html.erb).
      class Index < RepecwpHanami::Action
        # @return [void]
        def handle(_request, response)
          response[:archives] = Repos::ArchiveRepo.new.all
        end
      end
    end
  end
end
