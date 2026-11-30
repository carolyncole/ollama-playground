# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Presenter for the paper show page. Ported from repecwp's
      # app/views/papers/show.html.erb and `ApplicationHelper#format_authors`.
      class Show < RepecwpHanami::View
        expose :paper
        expose :notice
        expose :current_user, layout: true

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
      end
    end
  end
end
