# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      class Show < RepecwpHanami::View
        include Deps["repos.paper_repo", "repos.series_repo"]

        expose :paper do |id:|
          paper_repo.get(id.to_i)
        end

        # @return [Array<Hash>] one entry per non-blank author, with :name, :fname, :lname, :workplace
        expose :authors do |paper|
          (1..5).filter_map do |n|
            first = paper.public_send(:"author#{n}first")
            next if first.nil? || first.empty?

            last = paper.public_send(:"author#{n}last")
            mid = paper.public_send(:"author#{n}mid")

            {
              name: [first, mid, last].compact.join(" "),
              fname: first,
              lname: last,
              workplace: paper.public_send(:"author#{n}workplace")
            }
          end
        end

        expose :paper_series_label do |paper|
          series = safe_series(paper.series_id)
          series && "Go to #{series.sectionurlid}"
        end

        expose :paper_series_path do |paper, context:|
          series = safe_series(paper.series_id)
          series && context.routes.path(:series, id: series.id)
        end

        private

        def safe_series(id)
          return nil unless id

          series_repo.get(id)
        rescue ROM::TupleCountMismatchError
          nil
        end
      end
    end
  end
end
