// modelo de receta, reemplaza al viejo Product que era de la tienda
import mongoose, { Schema, Document } from "mongoose";

export type Difficulty = "Fácil" | "Media" | "Difícil";

// asi se ve una receta para typescript
export interface IRecipe extends Document {
    name: string;
    image: string;
    description: string;
    prepTime: string; // ej "30 min", lo dejo como texto para no complicarme con numeros y unidades
    difficulty: Difficulty;
    servings: number;
    ingredients: string[]; // esto y los steps solo se piden en el detalle, no en el listado
    steps: string[];
}

const RecipeSchema = new Schema<IRecipe>({
    name: { type: String, required: true },
    image: { type: String, required: true }, // aca guardo el public_id de cloudinary, no la url completa
    description: { type: String, required: true },
    prepTime: { type: String, required: true },
    difficulty: { type: String, enum: ["Fácil", "Media", "Difícil"], required: true },
    servings: { type: Number, required: true },
    ingredients: { type: [String], required: true },
    steps: { type: [String], required: true },
});

// esto evita que mongoose explote en dev por recargar el modelo dos veces (next hace hot reload)
const Recipe = mongoose.models.Recipe || mongoose.model<IRecipe>("Recipe", RecipeSchema);
export default Recipe;
