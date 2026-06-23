// guarda que receta marco como favorita cada usuario (antes era productId, ahora recipeId)
import mongoose, { Schema, Document } from "mongoose";

export interface IFavorite extends Document {
    userId: string;
    recipeId: string;
}

const FavoriteSchema = new Schema<IFavorite>({
    userId: { type: String, required: true },
    recipeId: { type: String, required: true },
});

const Favorite = mongoose.models.Favorite || mongoose.model<IFavorite>("Favorite", FavoriteSchema);
export default Favorite;
