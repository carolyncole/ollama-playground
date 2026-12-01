# frozen_string_literal: true

# Ported from repecwp/spec/factories/users.rb. There's no ActiveRecord model to back this
# factory, so `initialize_with` persists straight through `UserRepo#create` and returns the
# resulting struct (with a real `id`, needed by `sign_in` in spec/support/authentication.rb).
FactoryBot.define do
  # `class:` is never actually instantiated -- `initialize_with`/`to_create` below persist
  # straight through the repo and return its struct instead. `Hash` is just a harmless
  # placeholder so FactoryBot's eager class lookup has something real to resolve.
  factory :user, class: Hash do
    sequence(:uid) { |n| "username#{n}" }
    provider { "entra_id" }

    initialize_with { RepecwpHanami::Repos::UserRepo.new.create(attributes.compact) }
    to_create { |instance| instance }

    factory :princeton_admin do
      role { "admin" }
      uid { role }
    end

    factory :valid_princeton_patron do
      role { "reader" }
      uid { role }
    end

    factory :unauthorized_princeton_patron do
      role { "foo" }
      uid { role }
    end
  end
end
