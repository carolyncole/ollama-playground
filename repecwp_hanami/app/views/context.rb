# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Logic every template needs regardless of which view rendered it.
    #
    # Kept to pure, side-effect-free helpers -- no repo/DB lookups here (see
    # the layer-mapping skill's note on the `current_user` mistake: that
    # belongs on each view's own `expose`, not the shared context).
    class Context < Hanami::View::Context
    end
  end
end
