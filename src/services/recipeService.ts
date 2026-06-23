import { connectDB } from "@/lib/mongodb";
import Recipe from "@/models/Recipe";

export type RecipeInput = {
  name: string;
  image: string;
  description: string;
  prepTime: string;
  difficulty: string;
  servings: number;
  ingredients: string[];
  steps: string[];
};

// Listado para la home — solo los campos que se ven en la tarjeta
export async function getAllRecipes() {
  await connectDB();
  const recipes = await Recipe.find({}, "name image prepTime difficulty");
  return JSON.parse(JSON.stringify(recipes));
}

// Listado completo para el panel de administración
export async function getAllRecipesAdmin() {
  await connectDB();
  const recipes = await Recipe.find({});
  return JSON.parse(JSON.stringify(recipes));
}

// Detalle completo de una receta (incluye ingredientes y pasos)
export async function getRecipeById(id: string) {
  await connectDB();
  const recipe = await Recipe.findById(id);
  return JSON.parse(JSON.stringify(recipe));
}

export async function createRecipe(data: RecipeInput) {
  await connectDB();
  const recipe = await Recipe.create(data);
  return JSON.parse(JSON.stringify(recipe));
}

export async function updateRecipe(id: string, data: Partial<RecipeInput>) {
  await connectDB();
  const recipe = await Recipe.findByIdAndUpdate(id, data, { new: true });
  return JSON.parse(JSON.stringify(recipe));
}

export async function deleteRecipe(id: string) {
  await connectDB();
  await Recipe.findByIdAndDelete(id);
  return { ok: true };
}
