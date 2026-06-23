"use client";

// la tarjetita de cada receta, esto reemplaza al ProductCard de la tienda
// la usan tanto la home como favoritos, por eso recibe todo por props y no trae nada solo

import Link from "next/link";
import { getImageUrl } from "@/lib/imageUrl";
import FavoriteButton from "@/components/FavoriteButton";

type Props = {
  id: string;
  name: string;
  image: string;
  prepTime: string;
  difficulty: string;
  isFavorite?: boolean; // si no le mando nada asumo que no es favorita
};

export default function RecipeCard({ id, name, image, prepTime, difficulty, isFavorite = false }: Props) {
  return (
    <article className="card-premium overflow-hidden h-full group">
      <div className="relative aspect-[4/5] overflow-hidden bg-mars-bg">
        <Link href={`/recipes/${id}`} className="block w-full h-full">
          <img
            src={getImageUrl(image, 600)}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mars-bg/70 via-transparent to-transparent pointer-events-none" />
        </Link>

        {/* la dificultad va arriba a la izquierda como una etiqueta */}
        <span className="absolute top-4 left-4 text-[0.625rem] tracking-[0.18em] uppercase text-mars-gold-light/90 px-3 py-1 border border-mars-gold/20 bg-mars-bg/60 backdrop-blur-sm rounded-sm pointer-events-none">
          {difficulty}
        </span>

        {/* el corazoncito de favoritos va arriba a la derecha, encima de la foto */}
        <div className="absolute top-4 right-4 z-10">
          <FavoriteButton recipeId={id} isFavorite={isFavorite} />
        </div>
      </div>

      <Link href={`/recipes/${id}`} className="block p-6 md:p-7 no-underline">
        <h3 className="font-serif text-lg text-mars-text leading-snug mb-4 min-h-[3rem] group-hover:text-mars-gold-light transition-colors duration-300">
          {name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-mars-gold font-semibold tracking-wide">⏱ {prepTime}</p>
          <span className="text-[0.6875rem] tracking-[0.14em] uppercase text-mars-muted group-hover:text-mars-gold-light transition-colors duration-300">
            Ver receta
          </span>
        </div>
      </Link>
    </article>
  );
}
