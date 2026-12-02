# frozen_string_literal: true

module RepecwpHanami
  module Actions
    module Archives
      # `GET /archives/:id` — ported from Rails' `ArchivesController#show`.
      # Public — `authenticate_user!` was skipped for this action in Rails.
      # No-op: the `:id` route param passes through to the view
      # ({Views::Archives::Show}) as plain input via Hanami's auto-render,
      # which fetches the archive itself.
      class Show < RepecwpHanami::Action
        # A non-numeric `:id` (e.g. `/archives/banana`) is rejected here
        # with a 422 instead of `.to_i`-coercing it to `0` and letting
        # {ArchiveRepo#get} raise `ROM::TupleCountMismatchError` for what
        # looks like a generic "not found". A syntactically valid but
        # nonexistent id (`/archives/-1`) still reaches {ArchiveRepo#get}
        # and still raises that error, unchanged.
        #
        # @see RepecwpHanami::Action#reject_invalid_params
        params do
          required(:id).filled(:integer)
        end

        # @param request [Hanami::Action::Request]
        # @param response [Hanami::Action::Response]
        # @return [void]
        def handle(request, response)
        end
      end
    end
  end
end
