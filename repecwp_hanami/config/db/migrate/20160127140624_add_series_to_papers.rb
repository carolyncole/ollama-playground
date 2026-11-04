# frozen_string_literal: true

ROM::SQL.migration do
  change do
    alter_table :papers do
      add_foreign_key :series_id, :series, index: true
    end
  end
end
