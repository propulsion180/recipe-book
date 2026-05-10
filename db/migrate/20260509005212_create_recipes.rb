class CreateRecipes < ActiveRecord::Migration[8.1]
  def change
    create_table :recipes do |t|
      t.string :title
      t.text :description
      t.text :ingredients
      t.text :ingredients_amounts
      t.text :instructions

      t.timestamps
    end
  end
end
