# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Presenter for the paper show page. Ported from repecwp's
      # app/views/papers/show.html.erb and `ApplicationHelper#format_authors`.
      # Fetches the paper directly, keyed off the `:id` route param (see
      # {RepecwpHanami::Views::Archives::Show}).
      class Show < RepecwpHanami::View
        include Deps["repos.paper_repo"]

        # @param id [String] the paper's id, from the `:id` route param
        # @return [Structs::Paper]
        # @raise [ROM::TupleCountMismatchError] if no paper has that id
        expose(:paper) { |id:| paper_repo.get(id.to_i) }

        # One entry per author slot (1..5) that has a first name, mirroring
        # `ApplicationHelper#format_authors`. Pure logic over the paper's
        # own attributes, so it lives here rather than in a shared helper.
        #
        # @return [Array<Hash>]
        expose :authors do |paper|
          (1..5).filter_map do |n|
            first = paper.public_send(:"author#{n}first")
            next if first.nil? || first.empty?

            {
              name: [first, paper.public_send(:"author#{n}mid"), paper.public_send(:"author#{n}last")].join(" "),
              fname: first,
              lname: paper.public_send(:"author#{n}last"),
              workplace: paper.public_send(:"author#{n}workplace")
            }
          end
        end

        # The "Go to <sectionurlid>" link to the paper's series, or nil if
        # it has none — `paper.series` is itself a repo-joined lookup, but
        # the href/label building around it is template logic worth
        # hoisting out.
        #
        # @return [Hash{href: String, label: String}, nil]
        expose :series_link do |paper|
          next unless paper.series

          {href: "/series/#{paper.series.id}", label: "Go to #{paper.series.sectionurlid}"}
        end
      end
    end
  end
end
