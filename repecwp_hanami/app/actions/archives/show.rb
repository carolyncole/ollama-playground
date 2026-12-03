# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id` — ported from Rails' `ArchivesController#show`.
      # Public — `authenticate_user!` was skipped for this action in Rails.
      # HTML: a no-op -- the `:id` route param passes through to the view
      # ({Views::Archives::Show}) as plain input via Hanami's auto-render,
      # which fetches the archive itself. JSON: handled directly here (see
      # {#handle}) -- the view/template layer has no JSON presentation to
      # offer, so this serializes {RepecwpHanami::Repos::ArchiveRepo#get}'s
      # struct straight to JSON via `Dry::Struct#to_h`, with no
      # intervening view.
      class Show < RepecwpHanami::Action
        include Deps["repos.archive_repo"]

        config.formats.register(:json, "application/json")
        config.formats.accept :html, :json

        # A non-numeric `:id` (e.g. `/archives/banana`) is rejected here
        # with a 422 instead of `.to_i`-coercing it to `0` and letting
        # {RepecwpHanami::Repos::ArchiveRepo#get} raise
        # `ROM::TupleCountMismatchError` for what looks like a generic
        # "not found". A syntactically valid but nonexistent id
        # (`/archives/-1`) still reaches
        # {RepecwpHanami::Repos::ArchiveRepo#get} and still raises that
        # error, unchanged.
        #
        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:id).filled(:integer)
        end

        # A request whose negotiated format (see `config.formats.accept`
        # above) is `:json` -- i.e. an `Accept: application/json` header --
        # is served directly here, bypassing the view entirely. Any other
        # format is a no-op, falling through to Hanami's HTML auto-render.
        #
        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
          return unless response.format == :json

          response.body = archive_repo.get(request.params[:id]).to_h.to_json
        end
      end
    end
  end
end
