export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getFavoritesByUser } from "@/services/favoriteService";
import FavoritesView from "@/components/FavoritesView";

export default async function FavoritesPage() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) redirect("/login");

    let recipes: { _id: string; name: string; image: string; prepTime: string; difficulty: string }[] = [];
    try {
        recipes = await getFavoritesByUser(session.user.id);
    } catch {
        recipes = [];
    }

    return <FavoritesView recipes={recipes} />;
}
