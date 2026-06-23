import SectionHeader from "@/components/ui/SectionHeader";
import RecipeList from "@/components/RecipeList";
import EmptyState from "@/components/EmptyState";

type Recipe = { _id: string; name: string; image: string; prepTime: string; difficulty: string };

type Props = {
  recipes: Recipe[];
  favoriteIds: string[];
  dbError: boolean;
};

export default function CatalogSection({ recipes, favoriteIds, dbError }: Props) {
  return (
    <section id="catalogo" className="landing-section border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader eyebrow="Catálogo" title="Nuestras recetas" subtitle="Recetas probadas y explicadas paso a paso." />
        {dbError ? (
          <EmptyState emoji="🔌" title="Sin conexión a la base de datos" description="Verifica MongoDB Atlas y reinicia el servidor." />
        ) : recipes.length === 0 ? (
          <EmptyState emoji="🍳" title="Catálogo vacío" description="Ejecuta: curl -X POST http://localhost:3000/api/seed" />
        ) : (
          <RecipeList recipes={recipes} favoriteIds={favoriteIds} />
        )}
      </div>
    </section>
  );
}
