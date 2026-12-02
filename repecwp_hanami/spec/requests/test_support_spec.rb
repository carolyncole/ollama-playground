# frozen_string_literal: true

RSpec.describe "GET /test/sign_in", type: :request, db: true do
  it "sets session[:omniauth], so later requests see that user as signed in" do
    user = FactoryBot.create(:princeton_admin)

    get "/test/sign_in?provider=#{user.provider}&uid=#{user.uid}"
    expect(last_response.status).to eq(200)

    get "/archives/new"
    expect(last_response.status).to eq(200)
  end
end
