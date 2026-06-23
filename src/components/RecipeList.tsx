"use client";

import RecipeCard from "@/components/RecipeCard";

type Recipe = { _id: string; name: string; image: string; prepTime: string; difficulty: string };
type Props = { recipes: Recipe[]; favoriteIds?: string[] };

export default function RecipeList({ recipes, favoriteIds = [] }: Props) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe._id}
          id={recipe._id}
          name={recipe.name}
          image={recipe.image}
          prepTime={recipe.prepTime}
          difficulty={recipe.difficulty}
          isFavorite={favoriteIds.includes(String(recipe._id))}
        />
      ))}
    </div>
  );
}
