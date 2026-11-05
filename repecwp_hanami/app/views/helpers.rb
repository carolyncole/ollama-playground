# auto_register: false
# frozen_string_literal: true

module RepecwpHanami
  module Views
    # Ported from repecwp's ApplicationHelper. `format_file_url` and `format_handle`
    # aren't here -- they're pure logic over an already-loaded struct, so they live
    # as struct methods instead (see RepecwpHanami::Structs::Paper#format_file_url).
    # `script_name` isn't needed either -- it only existed in Rails to prefix asset
    # paths under a configurable mount point, which doesn't apply here.
    module Helpers
      # Mirrors ApplicationHelper#format_authors. Builds one entry per author slot
      # (1..5) that has a first name set, skipping empty ones.
      #
      # @param paper [RepecwpHanami::Structs::Paper]
      # @return [Array<Hash>] each with :name, :fname, :lname, :workplace
      def format_authors(paper)
        (1..5).filter_map do |n|
          first = paper.public_send(:"author#{n}first")
          next if first.to_s.empty?

          {
            name: [first, paper.public_send(:"author#{n}mid"), paper.public_send(:"author#{n}last")].compact.join(" "),
            fname: first,
            lname: paper.public_send(:"author#{n}last"),
            workplace: paper.public_send(:"author#{n}workplace")
          }
        end
      end

      # Mirrors ApplicationHelper#series_link, but takes the already-loaded
      # series struct directly instead of re-fetching it by id.
      #
      # @param series [RepecwpHanami::Structs::Series, nil]
      # @return [String] an HTML-safe link, or "" if there's no series
      def series_link(series)
        return "".html_safe if series.nil?

        %(<a class="button" href="/series/#{series.id}">Go to #{escape_html(series.sectionurlid)}</a>).html_safe
      end
    end
  end
end
