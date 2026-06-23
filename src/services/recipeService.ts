// esta es la capa de servicios de recetas, aca va toda la logica con mongo
// las rutas (page.tsx, api/) no hablan directo con la base de datos, le piden todo a estas funciones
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

// esto es lo que pide la home, solo lo que se ve en la tarjetita (no traigo ingredientes ni pasos pq ahi no se usan)
export async function getAllRecipes() {
  await connectDB();
  const recipes = await Recipe.find({}, "name image prepTime difficulty");
  return JSON.parse(JSON.stringify(recipes)); // toca convertirlo asi pq mongoose devuelve objetos raros que next no puede serializar bien
}

// para el panel de admin, aca si traigo la receta completa
export async function getAllRecipesAdmin() {
  await connectDB();
  const recipes = await Recipe.find({});
  return JSON.parse(JSON.stringify(recipes));
}

// el detalle de una receta (/recipes/[id]), aca si van los ingredientes y los pasos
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
