// editar y borrar una receta puntual, el [id] de la carpeta es el id de mongo
// en esta version de next el params viene como promesa, toca hacerle await antes de usarlo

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

// no uso el request aca, por eso le puse _request (asi no me sale el warning de variable sin usar)
export async function DELETE(_request: Request, { params }: Params) {
    const session = await requireAdmin();
    if (!session) return unauthorizedResponse();

    const { id } = await params;
    await deleteRecipe(id);
    return NextResponse.json({ ok: true });
}
