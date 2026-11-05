# frozen_string_literal: true

# Unit spec for app/actions/health/show.rb -- see
# spec/requests/health_monitor_spec.rb for the equivalent through a real
# request.
RSpec.describe RepecwpHanami::Actions::Health::Show do
  it "returns a JSON OK body" do
    response = described_class.new.call({})

    expect(response.status).to eq(200)
    expect(response.body.join).to eq('{"status":"OK"}')
    expect(response.format).to eq(:json)
  end
end
