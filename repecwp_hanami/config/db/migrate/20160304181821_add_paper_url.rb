# frozen_string_literal: true

ROM::SQL.migration do
  change do
    alter_table :papers do
      add_column :url, String
    end
  end
end
