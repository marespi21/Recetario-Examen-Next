import { getImageUrl } from "@/lib/imageUrl";
import FavoriteButton from "@/components/FavoriteButton";

type Recipe = {
    _id: string;
    name: string;
    image: string;
    description: string;
    prepTime: string;
    difficulty: string;
    servings: number;
    ingredients: string[];
    steps: string[];
};

type Props = { recipe: Recipe; isFavorite: boolean };

export default function RecipeDetail({ recipe, isFavorite }: Props) {
    return (
        <div className="landing-section">
            <div className="max-w-5xl mx-auto px-4 md:px-8">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                    <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/[0.06]">
                        <img
                            src={getImageUrl(recipe.image, 700)}
                            alt={recipe.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4">
                            <FavoriteButton recipeId={recipe._id} isFavorite={isFavorite} />
                        </div>
                    </div>

                    <div>
                        <p className="eyebrow mb-3">{recipe.difficulty}</p>
                        <h1 className="font-serif text-3xl md:text-4xl text-mars-text font-semibold tracking-tight leading-tight">
                            {recipe.name}
                        </h1>
                        <p className="mt-4 text-mars-muted font-light leading-relaxed">{recipe.description}</p>

                        <div className="mt-6 flex gap-8">
                            <div>
                                <p className="text-[0.6875rem] tracking-[0.14em] uppercase text-mars-muted">
                                    Tiempo de preparación
                                </p>
                                <p className="text-mars-gold font-semibold mt-1">⏱ {recipe.prepTime}</p>
                            </div>
                            <div>
                                <p className="text-[0.6875rem] tracking-[0.14em] uppercase text-mars-muted">
                                    Porciones
                                </p>
                                <p className="text-mars-gold font-semibold mt-1">🍽 {recipe.servings}</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h2 className="font-serif text-xl text-mars-text mb-3">Ingredientes</h2>
                            <ul className="space-y-2">
                                {recipe.ingredients.map((ingredient, i) => (
                                    <li key={i} className="text-mars-muted text-sm flex gap-2">
                                        <span className="text-mars-gold">•</span>
                                        {ingredient}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-10 md:mt-14 card-premium p-6 md:p-10">
                    <h2 className="font-serif text-xl text-mars-text mb-6">Pasos de preparación</h2>
                    <ol className="space-y-5">
                        {recipe.steps.map((step, i) => (
                            <li key={i} className="flex gap-4">
                                <span className="shrink-0 w-8 h-8 rounded-full border border-mars-gold/30 text-mars-gold flex items-center justify-center text-sm font-semibold">
                                    {i + 1}
                                </span>
                                <p className="text-mars-muted leading-relaxed pt-1">{step}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}
