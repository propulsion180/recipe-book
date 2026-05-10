class RemoveOldIngredientColumnsFromRecipes < ActiveRecord::Migration[8.1]
  def change
    remove_column :recipes, :ingredients, :text
    remove_column :recipes, :ingredients_amounts, :text
  end
end
