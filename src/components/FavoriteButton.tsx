"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type Props = {
  recipeId: string;
  isFavorite?: boolean;
  variant?: "overlay" | "inline";
};

export default function FavoriteButton({
  recipeId,
  isFavorite = false,
  variant = "overlay",
}: Props) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [liked, setLiked] = useState(isFavorite);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLiked(isFavorite);
  }, [isFavorite]);

  async function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (status === "loading" || loading) return;

    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipeId }),
      });

      if (!res.ok) {
        if (res.status === 401) router.push("/login");
        return;
      }

      const data = await res.json();
      setLiked(Boolean(data.isFavorite));
    } finally {
      setLoading(false);
    }
  }

  const overlayClass =
    "w-9 h-9 rounded-full border border-white/10 bg-mars-bg/60 backdrop-blur-sm flex items-center justify-center text-mars-muted hover:text-mars-gold hover:border-mars-gold/30 transition-all duration-300 disabled:opacity-60";

  const inlineClass =
    "btn-secondary inline-flex items-center gap-2 disabled:opacity-60";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      aria-label={liked ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={liked}
      className={variant === "overlay" ? overlayClass : inlineClass}
    >
      {liked ? (
        <svg
          className={`w-4 h-4 text-mars-gold fill-mars-gold ${variant === "inline" ? "shrink-0" : ""}`}
          viewBox="0 0 24 24"
        >
          <path d="M12 17.3l-6.2 3.3 1.2-6.9L2 9.2l7-1L12 2l3 6.2 7 1-5 4.5 1.2 6.9z" />
        </svg>
      ) : (
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M12 17.3l-6.2 3.3 1.2-6.9L2 9.2l7-1L12 2l3 6.2 7 1-5 4.5 1.2 6.9z" />
        </svg>
      )}
      {variant === "inline" && (
        <span>{liked ? "Quitar de favoritos" : "Agregar a favoritos"}</span>
      )}
    </button>
  );
}
