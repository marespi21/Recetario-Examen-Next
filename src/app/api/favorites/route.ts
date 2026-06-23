// API de favoritos — agregar o quitar una receta de favoritos (requiere sesión).

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { toggleFavorite } from "@/services/favoriteService";

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
    }

    const { recipeId } = await request.json();
    if (!recipeId) {
        return NextResponse.json({ error: "Falta recipeId" }, { status: 400 });
    }

    const result = await toggleFavorite(session.user.id, recipeId);
    return NextResponse.json(result);
}
