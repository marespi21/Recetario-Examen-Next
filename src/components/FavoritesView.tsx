import Link from "next/link";
import RecipeList from "@/components/RecipeList";
import SectionHeader from "@/components/ui/SectionHeader";

type Recipe = { _id: string; name: string; image: string; prepTime: string; difficulty: string };

type Props = { recipes: Recipe[] };

export default function FavoritesView({ recipes }: Props) {
  const favoriteIds = recipes.map((r) => String(r._id));

  return (
    <div className="landing-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader
          eyebrow="Guardados"
          title="Favoritos"
          subtitle="Tus recetas favoritas en un solo lugar."
        />

        {recipes.length === 0 ? (
          <div className="card-premium p-10 md:p-14 text-center max-w-lg mx-auto">
            <p className="text-mars-muted mb-8">Aún no tienes recetas favoritas guardadas.</p>
            <Link href="/#catalogo" className="btn-primary">
              Ver recetas
            </Link>
          </div>
        ) : (
          <RecipeList recipes={recipes} favoriteIds={favoriteIds} />
        )}
      </div>
    </div>
  );
}
