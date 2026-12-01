# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /priarch.rdf` — every archive in ReDIF-Archive 1.0 format, as plain text.
      # Legacy endpoint (Rails' `get 'priarch', format: true`), porting `archives/index.rdf.erb`.
      # Public; no authentication required.
      class Rdf < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        def handle(request, response)
          response.format = "text/plain"
          response.body = archive_repo.all.map { |archive|
            <<~TEXT
              Template-type: ReDIF-Archive 1.0
              Handle: #{archive.handle}
              Name: #{archive.name}
              Maintainer-Email: #{archive.maintainer_email}
              Description: #{archive.description&.strip}
              URL: #{archive.url}
            TEXT
          }.join("\n")
        end
      end
    end
  end
end
