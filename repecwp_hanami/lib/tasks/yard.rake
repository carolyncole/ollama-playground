# frozen_string_literal: true

begin
  require "yard"

  YARD::Rake::YardocTask.new(:yard)

  desc "Check for undocumented methods/classes"
  task "yard:check" => :yard do
    stats = YARD::CLI::Stats.new
    stats.run("--list-undoc")
  end
rescue LoadError
  desc "yard (not available: add the yard gem to the :development group)"
  task :yard do
    warn "yard is not installed — run `bundle install` with the yard gem in your Gemfile"
  end
end
