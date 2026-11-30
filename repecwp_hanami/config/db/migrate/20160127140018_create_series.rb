# frozen_string_literal: true

ROM::SQL.migration do
  change do
    create_table :series do
      primary_key :id
      column :name, String
      column :provider_name, String
      column :provider_homepage, String
      column :provider_institution, String
      column :maintainer_name, String
      column :maintainer_email, String
      column :series_type, String
      column :handle, String
      column :sectionurlid, String
      column :base_url, String
      column :pri_handle, String

      column :created_at, :timestamp, null: false
      column :updated_at, :timestamp, null: false
    end
  end
end
