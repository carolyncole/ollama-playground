# frozen_string_literal: true

ROM::SQL.migration do
  change do
    create_table :papers do
      primary_key :id
      column :title, String
      column :author1first, String
      column :author1mid, String
      column :author1last, String
      column :author1workplace, String
      column :author2first, String
      column :author2mid, String
      column :author2last, String
      column :author2workplace, String
      column :author3first, String
      column :author3mid, String
      column :author3last, String
      column :author3workplace, String
      column :author4first, String
      column :author4mid, String
      column :author4last, String
      column :author4workplace, String
      column :author5first, String
      column :author5mid, String
      column :author5last, String
      column :author5workplace, String
      column :abstract, String, text: true
      column :creationdate, String
      column :sectionurlid, String
      column :papernumber, String
      column :filefunction, String
      column :jel, String
      column :keywords, String
      column :suppress, TrueClass
      column :wpid, Integer

      column :created_at, :timestamp, null: false
      column :updated_at, :timestamp, null: false
    end
  end
end
