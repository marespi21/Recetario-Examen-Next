// el FavoriteButton (el cora de las tarjetas) le pega a esta ruta cuando le dan clic
// si no esta logueado responde 401 y el boton de react lo manda pa /login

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

    // toggleFavorite ya se encarga de saber si toca quitarlo o agregarlo
    const result = await toggleFavorite(session.user.id, recipeId);
    return NextResponse.json(result);
}
