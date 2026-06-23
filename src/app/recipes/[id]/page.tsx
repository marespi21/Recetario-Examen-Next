export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getRecipeById } from "@/services/recipeService";
import { isRecipeFavorite } from "@/services/favoriteService";
import RecipeDetail from "@/components/RecipeDetail";

type Params = { params: Promise<{ id: string }> };

export default async function RecipeDetailPage({ params }: Params) {
    const { id } = await params;

    const recipe = await getRecipeById(id);
    if (!recipe) notFound();

    const session = await getServerSession(authOptions);
    let isFavorite = false;
    if (session?.user?.id) {
        isFavorite = await isRecipeFavorite(session.user.id, id);
    }

    return <RecipeDetail recipe={recipe} isFavorite={isFavorite} />;
}
