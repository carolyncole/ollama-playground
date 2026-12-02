# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Series
      # Presenter for the new-series form page. Ported from repecwp's
      # app/views/series/new.html.erb (`@series = Series.new`).
      #
      # There's no Hanami equivalent of an unsaved `ActiveRecord` instance —
      # {RepecwpHanami::Structs::Series} is immutable and backed by a real
      # row, so it can't represent a blank, not-yet-persisted series. A
      # plain `Struct` with the same readers the `_form` partial needs
      # (all nil) stands in instead.
      class New < RepecwpHanami::View
        # Stand-in for an unsaved series — same reader interface as
        # {RepecwpHanami::Structs::Series}, all nil.
        BLANK_SERIES = Struct.new(
          :id, :name, :provider_name, :provider_homepage, :provider_institution,
          :maintainer_name, :maintainer_email, :series_type, :handle, :sectionurlid
        ).new

        expose(:series) { BLANK_SERIES }

        # See {Archives::New} re: these three.
        #
        # @return ["post", "patch"]
        expose(:form_method) { |series| series.id.nil? ? "post" : "patch" }

        # @return [String]
        expose(:form_action) { |series| series.id.nil? ? "/series" : "/series/#{series.id}" }

        # @return [String]
        expose(:submit_label) { |series| series.id.nil? ? "Create Series" : "Update Series" }
      end
    end
  end
end
