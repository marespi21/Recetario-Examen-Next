import mongoose, { Schema, Document } from "mongoose";

export type Difficulty = "Fácil" | "Media" | "Difícil";

export interface IRecipe extends Document {
    name: string;
    image: string;
    description: string;
    prepTime: string;
    difficulty: Difficulty;
    servings: number;
    ingredients: string[];
    steps: string[];
}

const RecipeSchema = new Schema<IRecipe>({
    name: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    prepTime: { type: String, required: true },
    difficulty: { type: String, enum: ["Fácil", "Media", "Difícil"], required: true },
    servings: { type: Number, required: true },
    ingredients: { type: [String], required: true },
    steps: { type: [String], required: true },
});

// "models.Recipe ||" evita redefinir el modelo si ya existe (problema común en Next.js)
const Recipe = mongoose.models.Recipe || mongoose.model<IRecipe>("Recipe", RecipeSchema);
export default Recipe;

/* Este archivo define cómo luce una receta en MongoDB.
Primero la interfaz indica qué propiedades tiene una receta. Luego el Schema de
Mongoose especifica cómo se guardan esos datos y cuáles campos son obligatorios.
"ingredients" y "steps" solo se muestran en la vista de detalle, no en el listado. */
