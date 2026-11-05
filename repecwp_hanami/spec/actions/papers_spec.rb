# frozen_string_literal: true

# Unit specs for app/actions/papers/*.rb -- see spec/actions/archives_spec.rb
# for the pattern (calling each action class directly rather than through
# the router). Request-level behavior is covered instead by
# spec/requests (no dedicated papers request spec exists in ../repecwp
# either) and spec/system/papers_spec.rb.
RSpec.describe "Actions::Papers", :db do
  describe "index" do
    it "requires sign-in, unlike archives/series (Rails: :index is not in papers' skip_before_action list)" do
      response = RepecwpHanami::Actions::Papers::Index.new.call({})

      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/")
    end

    it "exposes every paper to a signed-in user" do
      user = Factory[:user]
      Factory[:paper, title: "Paper One"]
      Factory[:paper, title: "Paper Two"]

      response = RepecwpHanami::Actions::Papers::Index.new.call(warden_as(user.uid))

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Paper One").and include("Paper Two")
    end
  end

  describe "show" do
    it "is public, unlike index" do
      paper = Factory[:paper, title: "Solo Paper"]

      response = RepecwpHanami::Actions::Papers::Show.new.call("id" => paper.id.to_s)

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Solo Paper")
    end
  end

  describe "new" do
    it "redirects a guest instead of rendering the form" do
      response = RepecwpHanami::Actions::Papers::New.new.call({})

      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/")
    end

    it "renders an empty form with the series picker, for a signed-in user" do
      user = Factory[:user]
      # The picker's <option> text is the series' sectionurlid, not its name
      # (see app/templates/papers/_form.html.erb).
      series = Factory[:series, sectionurlid: "pickable-series"]

      response = RepecwpHanami::Actions::Papers::New.new.call(warden_as(user.uid))

      expect(response.status).to eq(200)
      expect(response.body.join).to include('name="paper[title]"')
      expect(response.body.join).to include(%(<option value="#{series.id}">pickable-series</option>))
    end
  end

  describe "create" do
    it "redirects a guest instead of creating anything" do
      response = RepecwpHanami::Actions::Papers::Create.new.call("paper" => {"title" => "Nope"})

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::PaperRepo.new.all).to be_empty
    end

    it "creates the paper and redirects to it, for a signed-in user" do
      user = Factory[:user]
      series = Factory[:series]

      response = RepecwpHanami::Actions::Papers::Create.new.call(warden_as(user.uid).merge(
        "paper" => {"title" => "New Paper", "papernumber" => "wp-1", "series_id" => series.id.to_s}
      ))

      paper = RepecwpHanami::Repos::PaperRepo.new.all.first
      expect(paper).to have_attributes(title: "New Paper", series_id: series.id)
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/papers/#{paper.id}")
      expect(response.flash.next[:notice]).to eq("Paper was successfully created.")
    end

    it "coerces suppress from the form's \"1\"/\"0\" strings to a real boolean" do
      user = Factory[:user]

      RepecwpHanami::Actions::Papers::Create.new.call(warden_as(user.uid).merge(
        "paper" => {"title" => "Suppressed Paper", "suppress" => "1"}
      ))

      expect(RepecwpHanami::Repos::PaperRepo.new.all.first.suppress).to be(true)
    end

    it "coerces a blank series_id to nil rather than an invalid integer" do
      user = Factory[:user]

      RepecwpHanami::Actions::Papers::Create.new.call(warden_as(user.uid).merge(
        "paper" => {"title" => "Seriesless Paper", "series_id" => ""}
      ))

      expect(RepecwpHanami::Repos::PaperRepo.new.all.first.series_id).to be_nil
    end
  end

  describe "edit" do
    it "redirects a guest instead of rendering the form" do
      paper = Factory[:paper]

      response = RepecwpHanami::Actions::Papers::Edit.new.call("id" => paper.id.to_s)

      expect(response.status).to eq(302)
    end

    it "exposes the paper and the series picker to a signed-in admin (the template only renders the form for one)" do
      user = Factory[:user, role: "admin"]
      paper = Factory[:paper, title: "Editable Paper"]

      response = RepecwpHanami::Actions::Papers::Edit.new.call(warden_as(user.uid).merge("id" => paper.id.to_s))

      expect(response.status).to eq(200)
      expect(response.body.join).to include("Editable Paper")
    end
  end

  describe "update" do
    it "redirects a guest instead of updating anything" do
      paper = Factory[:paper, title: "Untouched"]

      response = RepecwpHanami::Actions::Papers::Update.new.call(
        "id" => paper.id.to_s, "paper" => {"title" => "Changed"}
      )

      expect(response.status).to eq(302)
      expect(RepecwpHanami::Repos::PaperRepo.new.get(paper.id).title).to eq("Untouched")
    end

    it "updates the paper and redirects to it, for a signed-in user" do
      user = Factory[:user]
      paper = Factory[:paper, title: "Old Title"]

      response = RepecwpHanami::Actions::Papers::Update.new.call(warden_as(user.uid).merge(
        "id" => paper.id.to_s, "paper" => {"title" => "New Title"}
      ))

      expect(RepecwpHanami::Repos::PaperRepo.new.get(paper.id).title).to eq("New Title")
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/papers/#{paper.id}")
      expect(response.flash.next[:notice]).to eq("Paper was successfully updated.")
    end
  end

  describe "destroy" do
    it "redirects a guest instead of deleting anything -- a real Rails-source quirk, since the index's" \
       " Destroy link isn't admin-gated at all (see app/actions/papers/destroy.rb)" do
      paper = Factory[:paper]

      response = RepecwpHanami::Actions::Papers::Destroy.new.call("id" => paper.id.to_s)

      expect(response.status).to eq(302)
      expect { RepecwpHanami::Repos::PaperRepo.new.get(paper.id) }.not_to raise_error
    end

    it "deletes the paper and redirects to the index, for any signed-in user" do
      user = Factory[:user]
      paper = Factory[:paper]

      response = RepecwpHanami::Actions::Papers::Destroy.new.call(warden_as(user.uid).merge("id" => paper.id.to_s))

      expect(RepecwpHanami::Repos::PaperRepo.new.all).to be_empty
      expect(response.status).to eq(302)
      expect(response.headers["Location"]).to eq("/papers")
      expect(response.flash.next[:notice]).to eq("Paper was successfully destroyed.")
    end
  end
end
