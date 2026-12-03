# frozen_string_literal: true

module RepecwpHanami
  module Views
    module Papers
      # Ported from the Rails `PapersController#new` + `views/papers/new.html.erb`.
      class New < RepecwpHanami::View
        include Deps["repos.series_repo"]

        # Hanami::View has no equivalent of Rails' `Paper.new` unsaved
        # record -- this plain struct stands in for it, matching exactly the
        # fields the `_form` partial reads.
        BlankPaper = Struct.new(
          :id, :title,
          :author1first, :author1mid, :author1last, :author1workplace,
          :author2first, :author2mid, :author2last, :author2workplace,
          :author3first, :author3mid, :author3last, :author3workplace,
          :author4first, :author4mid, :author4last, :author4workplace,
          :author5first, :author5mid, :author5last, :author5workplace,
          :abstract, :creationdate, :sectionurlid, :papernumber, :url,
          :filefunction, :jel, :keywords, :suppress, :series_id
        )

        expose(:paper) { BlankPaper.new }
        expose(:all_series) { series_repo.all }
      end
    end
  end
end
