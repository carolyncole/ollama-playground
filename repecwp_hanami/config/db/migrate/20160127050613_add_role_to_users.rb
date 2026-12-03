ROM::SQL.migration do
  change do
    alter_table :users do
      add_column :role, String
    end
  end
end
