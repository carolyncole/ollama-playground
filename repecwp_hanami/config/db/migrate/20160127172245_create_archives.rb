# frozen_string_literal: true

ROM::SQL.migration do
  change do
    create_table :archives do
      primary_key :id
      column :handle, String
      column :name, String
      column :maintainer_email, String
      column :description, String, text: true
      column :url, String

      column :created_at, DateTime, null: false
      column :updated_at, DateTime, null: false
    end
  end
end
