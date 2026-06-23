import { connectDB } from "@/lib/mongodb";
import Favorite from "@/models/Favorite";
import Recipe from "@/models/Recipe";

export async function toggleFavorite(userId: string, recipeId: string) { //toggle quita o pone el fav (schitche)
  // Se conecta a la base de datos y abre una conexion si no existe, o usa una existente si ya esta
  await connectDB();
  // busca el favorito en la tabla de favoritos para un usuario y una receta particular
  const existing = await Favorite.findOne({ userId, recipeId });
  // Si lo encuentra o si existe
  if (existing) {
    // Lo borra ya que existe
    await existing.deleteOne();
    return { isFavorite: false };
  }
  // lo crea si no existe.
  await Favorite.create({ userId, recipeId });
  return { isFavorite: true };//si no existe lo crea como fav
}

export async function getFavoritesByUser(userId: string) {
  await connectDB();
  const favorites = await Favorite.find({ userId }); // [{recipeId: 123}, {recipeId: 234}]
  const ids = favorites.map((f) => f.recipeId); //obtiene todos los fav por id , la f es de fav => [123, 234]
  const recipes = await Recipe.find({ _id: { $in: ids } }, "name image prepTime difficulty");
  return JSON.parse(JSON.stringify(recipes));
}

export async function getFavoriteIds(userId: string) {
  await connectDB();
  const favorites = await Favorite.find({ userId }); // [{recipeId: 123}, {recipeId: 234}]
  return favorites.map((f) => String(f.recipeId)); // [123, 234]
}

export async function isRecipeFavorite(userId: string, recipeId: string) {
  await connectDB();
  const existing = await Favorite.findOne({ userId, recipeId });
  return Boolean(existing); // true o false
}//para saber si esta en rojito o no el cora
