# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Ported from the Rails `SeriesController#new` + `series/new.html.erb`.
      class New < RepecwpHanami::View
        # See the comment on Views::Archives::New::BlankArchive -- same idea,
        # a plain stand-in for an unsaved record.
        BlankSeries = Struct.new(
          :id, :name, :provider_name, :provider_homepage, :provider_institution,
          :maintainer_name, :maintainer_email, :series_type, :handle, :sectionurlid
        )

        expose(:series) { BlankSeries.new }
      end
    end
  end
end
