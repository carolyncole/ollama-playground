# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Exposes a series and its papers to `app/templates/series/show.html.erb`.
      # `papers` is a separate exposure, not `series.papers` -- the repo
      # doesn't combine them for `#get` (see {RepecwpHanami::Repos::SeriesRepo}).
      class Show < RepecwpHanami::View
        expose :series
        expose :papers
      end
    end
  end
end
