# frozen_string_literal: true

ROM::SQL.migration do
  up do
    alter_table :users do
      drop_column :email
      drop_column :encrypted_password
      drop_column :reset_password_token
      drop_column :reset_password_sent_at
      drop_column :remember_created_at
      drop_column :sign_in_count
      drop_column :current_sign_in_ip
      drop_column :last_sign_in_ip
      drop_column :username
    end

    run "UPDATE users SET provider='entra_id'"
  end

  down do
    run "UPDATE users SET provider='cas'"
  end
end
