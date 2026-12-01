# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Series
      # `GET /priseri.rdf` — every series in ReDIF-Series 1.0 format, as plain text. Legacy
      # endpoint (Rails' `get 'priseri', format: true`), porting `series/index.rdf.erb`.
      # Public; no authentication required.
      class Rdf < RepecwpHanami::Action
        include Deps["repos.series_repo"]

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          response.format = "text/plain"
          response.body = series_repo.all.map { |series|
            <<~TEXT
              Template-type: ReDIF-Series 1.0
              Name: #{series.name}
              Provider-Name: #{series.provider_name}
              Provider-Homepage: #{series.provider_homepage}
              Provider-Institution: #{series.provider_institution}
              Maintainer-Name: #{series.maintainer_name}
              Maintainer-Email: #{series.maintainer_email}
              Type: #{series.series_type}
              Handle: #{series.handle}
            TEXT
          }.join("\n")
        end
      end
    end
  end
end
