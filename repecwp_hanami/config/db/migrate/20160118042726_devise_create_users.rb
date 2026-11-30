# frozen_string_literal: true

ROM::SQL.migration do
  change do
    create_table :users do
      primary_key :id

      # Database authenticatable
      column :email, String, null: false, default: ""
      column :encrypted_password, String, null: false, default: ""

      # Recoverable
      column :reset_password_token, String
      column :reset_password_sent_at, :timestamp

      # Rememberable
      column :remember_created_at, :timestamp

      # Trackable
      column :sign_in_count, Integer, default: 0, null: false
      column :current_sign_in_at, :timestamp
      column :last_sign_in_at, :timestamp
      column :current_sign_in_ip, String
      column :last_sign_in_ip, String

      column :created_at, :timestamp, null: false
      column :updated_at, :timestamp, null: false

      index :email, unique: true
      index :reset_password_token, unique: true
    end
  end
end
