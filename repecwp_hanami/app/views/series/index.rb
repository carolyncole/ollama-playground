# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Views for the `series` resource.
    module Series
      # Exposes every series to `app/templates/series/index.html.erb`. Each
      # series must already have `papers` combined (see
      # {RepecwpHanami::Repos::SeriesRepo#all}) -- the template shows a
      # per-series paper count.
      class Index < RepecwpHanami::View
        expose :series
      end
    end
  end
end
