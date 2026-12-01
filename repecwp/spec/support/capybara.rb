Capybara.register_driver :selenium do |app|
  options = Selenium::WebDriver::Firefox::Options.new
  options.add_argument("-headless")
  Capybara::Selenium::Driver.new(app, browser: :firefox, options: options)
end
