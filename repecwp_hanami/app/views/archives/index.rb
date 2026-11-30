# frozen_string_literal: true

module RepecwpHanami
  module Views
    # View classes for the `Archive` resource, one per action.
    module Archives
      # Presenter for the archives index page. Ported from repecwp's
      # app/views/archives/index.html.erb. `@archives`/`@current_user`
      # become the `archives`/`current_user` exposures; flash `notice`
      # becomes a plain exposure (nil until the index action sets it).
      class Index < RepecwpHanami::View
        expose :archives
        expose :notice
        expose :current_user, layout: true
      end
    end
  end
end
