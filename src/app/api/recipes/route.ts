// API de recetas — listado público y creación (solo admin).

import { NextResponse } from "next/server";
import { getAllRecipesAdmin, createRecipe } from "@/services/recipeService";
import { requireAdmin, unauthorizedResponse } from "@/lib/authHelpers";

// GET /api/recipes — usado por el panel de admin (incluye todos los campos)
export async function GET() {
    const recipes = await getAllRecipesAdmin();
    return NextResponse.json(recipes);
}

// POST /api/recipes — crear una receta nueva (solo admin)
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
