# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Archive` resource, one per action.
    module Archives
      # Presenter for the archives index page. Ported from repecwp's
      # app/views/archives/index.html.erb. `@archives` becomes the
      # `archives` exposure, fetched here directly rather than passed in
      # via `response[:archives]` (`current_user`/`notice` are defined on
      # {RepecwpHanami::View} itself, shared by every view).
      class Index < RepecwpHanami::View
        include Deps["repos.archive_repo"]

        # @return [Array<Structs::Archive>]
        expose(:archives) { archive_repo.all }
      end
    end
  end
end
