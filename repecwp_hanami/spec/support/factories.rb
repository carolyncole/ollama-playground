# frozen_string_literal: true

require "rom-factory"

Factory = ROM::Factory.configure { |config| config.rom = Hanami.app["db.rom"] }
  .struct_namespace(RepecwpHanami::Structs)

# ROM has no save callbacks, so every factory sets its own created_at/updated_at,
# the same way each repo's #create does.
Factory.define(:archive) do |f|
  f.sequence(:handle) { |n| "RePEc:test#{n}" }
  f.name "Test Archive"
  f.created_at { Time.now }
  f.updated_at { Time.now }
end

Factory.define(:series) do |f|
  f.sequence(:name) { |n| "Series #{n}" }
  f.base_url "https://example.org/papers/"
  f.created_at { Time.now }
  f.updated_at { Time.now }
end

Factory.define(:paper) do |f|
  f.sequence(:papernumber) { |n| "wp-#{n}" }
  f.title "A working paper"
  f.association(:series)
  f.created_at { Time.now }
  f.updated_at { Time.now }
end

Factory.define(:user) do |f|
  f.provider "cas"
  f.sequence(:uid) { |n| "user-#{n}" }
  f.created_at { Time.now }
  f.updated_at { Time.now }
end
