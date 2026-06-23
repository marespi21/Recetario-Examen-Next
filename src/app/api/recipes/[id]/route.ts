// API de una receta puntual — editar y eliminar (solo admin).

import { NextResponse } from "next/server";
import { updateRecipe, deleteRecipe } from "@/services/recipeService";
import { requireAdmin, unauthorizedResponse } from "@/lib/authHelpers";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
    const session = await requireAdmin();
    if (!session) return unauthorizedResponse();

    const { id } = await params;
    const data = await request.json();

    try {
        const recipe = await updateRecipe(id, data);
        return NextResponse.json(recipe);
    } catch (error) {
        const message = error instanceof Error ? error.message : "No se pudo actualizar la receta";
        return NextResponse.json({ error: message }, { status: 400 });
    }
}

export async function DELETE(_request: Request, { params }: Params) {
    const session = await requireAdmin();
    if (!session) return unauthorizedResponse();

    const { id } = await params;
    await deleteRecipe(id);
    return NextResponse.json({ ok: true });
}
