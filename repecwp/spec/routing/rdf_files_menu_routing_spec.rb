require "rails_helper"

# The "RDF Files" menu (app/views/pul-assets/_menu.html.erb) links to
# priarch_path(format: "rdf") and priseri_path(format: "rdf"). These routes
# are a documented "hack to serve up archive and series index files at old
# URLs" (config/routes.rb) and had no routing coverage at all.
RSpec.describe "RDF Files menu routing", type: :routing do
  # format: true on these routes makes the extension required, unlike the
  # resourceful archives/series routes where it's optional -- plain
  # "/priarch" and "/priseri" don't match.
  it "does not route /priarch without a format" do
    expect(get: "/priarch").not_to be_routable
  end

  it "routes /priarch.rdf to archives#index in rdf format" do
    expect(get: "/priarch.rdf").to route_to("archives#index", format: "rdf")
  end

  it "routes /priarch.json to archives#index in json format" do
    expect(get: "/priarch.json").to route_to("archives#index", format: "json")
  end

  it "does not route /priseri without a format" do
    expect(get: "/priseri").not_to be_routable
  end

  it "routes /priseri.rdf to series#index in rdf format" do
    expect(get: "/priseri.rdf").to route_to("series#index", format: "rdf")
  end

  it "routes /priseri.json to series#index in json format" do
    expect(get: "/priseri.json").to route_to("series#index", format: "json")
  end
end
