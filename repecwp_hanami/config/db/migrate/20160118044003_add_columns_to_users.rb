# frozen_string_literal: true

ROM::SQL.migration do
  change do
    alter_table :users do
      add_column :provider, String
      add_index :provider

      add_column :uid, String
      add_index :uid

      add_column :username, String
      add_index :username
    end
  end
end
