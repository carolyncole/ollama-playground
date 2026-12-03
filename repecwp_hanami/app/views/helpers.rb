# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Mixed into every template's `Scope` (bare method calls inside an ERB
    # template resolve against this module). Ported from the Rails
    # `ApplicationHelper`.
    module Helpers
      # Ported from the Rails `ApplicationHelper#format_handle`. Unlike the
      # Rails version, this doesn't re-query for the series -- `paper` is
      # expected to already carry its combined `series` (as returned by
      # {Repos::PaperRepo}).
      #
      # @param paper [Structs::Paper]
      # @return [String, nil] `"<series handle>:<papernumber>"`, or `nil` if
      #   the paper has no series
      def format_handle(paper)
        return if paper.series.nil?

        "#{paper.series.handle}:#{paper.papernumber}"
      end

      # Ported from the Rails `ApplicationHelper#format_authors`.
      #
      # @param paper [Structs::Paper]
      # @return [Array<Hash>] one entry per filled-in author slot (1..5),
      #   each with `:name`, `:fname`, `:lname`, `:workplace`
      def format_authors(paper)
        (1..5).filter_map do |n|
          first = paper.public_send(:"author#{n}first")
          next if first.nil? || first.empty?

          {
            name: format_name([first, paper.public_send(:"author#{n}mid"), paper.public_send(:"author#{n}last")]),
            fname: first,
            lname: paper.public_send(:"author#{n}last"),
            workplace: paper.public_send(:"author#{n}workplace")
          }
        end
      end

      # Ported from the Rails `ApplicationHelper#series_link`. Unlike the
      # Rails version, this takes the series itself (already available
      # wherever it's used) rather than re-querying by id.
      #
      # @param series [Structs::Series]
      # @return [String] a link to the series' show page
      def series_link(series)
        link_to("Go to #{series.sectionurlid}", "/series/#{series.id}", class: "button")
      end

      private

      # Ported from the Rails `ApplicationHelper#format_name`.
      def format_name(names)
        names.compact.join(" ")
      end
    end
  end
end
