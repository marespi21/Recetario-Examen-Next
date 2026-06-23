export const dynamic = "force-dynamic";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getAllRecipes } from "@/services/recipeService";
import { getFavoriteIds } from "@/services/favoriteService";
import HeroSection from "@/components/landing/HeroSection";
import CategoriesSection from "@/components/landing/CategoriesSection";
import CatalogSection from "@/components/landing/CatalogSection";

export default async function HomePage() {
    const session = await getServerSession(authOptions);
    let recipes: { _id: string; name: string; image: string; prepTime: string; difficulty: string }[] = [];
    let dbError = false;

    try {
        recipes = await getAllRecipes();
    } catch {
        dbError = true;
    }

    let favoriteIds: string[] = [];
    if (session?.user?.id && !dbError) {
        try {
            favoriteIds = await getFavoriteIds(session.user.id);
        } catch {
            /* ok */
        }
    }

    return (
        <>
            <HeroSection featuredImage={recipes[0]?.image} />
            <CategoriesSection />
            <CatalogSection recipes={recipes} favoriteIds={favoriteIds} dbError={dbError} />
        </>
    );
}
