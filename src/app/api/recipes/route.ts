// esta ruta la usa el panel de admin para ver/crear recetas
// ojo: el GET trae TODOS los campos (lo usa el panel para llenar la tabla), no es el mismo que se usa en la home

import { NextResponse } from "next/server";
import { getAllRecipesAdmin, createRecipe } from "@/services/recipeService";
import { requireAdmin, unauthorizedResponse } from "@/lib/authHelpers";

// trae todas las recetas, completas
export async function GET() {
    const recipes = await getAllRecipesAdmin();
    return NextResponse.json(recipes);
}

// crea una receta nueva, solo si el que esta logueado es admin
export async function POST(request: Request) {
    const session = await requireAdmin();
    if (!session) return unauthorizedResponse();

    const data = await request.json();

    try {
        const recipe = await createRecipe(data);
        return NextResponse.json(recipe);
    } catch (error) {
        const message = error instanceof Error ? error.message : "No se pudo crear la receta";
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
