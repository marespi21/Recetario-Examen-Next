"use client";

import { useEffect, useState } from "react";
import { getImageUrl } from "@/lib/imageUrl";
import ImageUploadField from "@/components/dashboard/ImageUploadField";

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

const emptyForm = {
  name: "",
  image: "",
  description: "",
  prepTime: "",
  difficulty: "Fácil",
  servings: "",
  ingredients: "",
  steps: "",
};

// Convierte el texto del textarea (una línea = un elemento) en una lista
function linesToArray(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export default function AdminRecipesPanel() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadRecipes() {
    setLoading(true);
    const res = await fetch("/api/recipes");
    if (res.ok) setRecipes(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    loadRecipes();
  }, []);

  function startEdit(recipe: Recipe) {
    setEditingId(recipe._id);
    setForm({
      name: recipe.name,
      image: recipe.image,
      description: recipe.description,
      prepTime: recipe.prepTime,
      difficulty: recipe.difficulty,
      servings: String(recipe.servings),
      ingredients: recipe.ingredients.join("\n"),
      steps: recipe.steps.join("\n"),
    });
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.image) {
      setError("Sube una imagen de la receta");
      return;
    }

    const payload = {
      name: form.name,
      image: form.image,
      description: form.description,
      prepTime: form.prepTime,
      difficulty: form.difficulty,
      servings: Number(form.servings),
      ingredients: linesToArray(form.ingredients),
      steps: linesToArray(form.steps),
    };

    const url = editingId ? `/api/recipes/${editingId}` : "/api/recipes";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Error al guardar");
      return;
    }

    cancelEdit();
    loadRecipes();
  }

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar esta receta?")) return;
    const res = await fetch(`/api/recipes/${id}`, { method: "DELETE" });
    if (res.ok) loadRecipes();
  }

  return (
    <div className="space-y-8">
      {/* Formulario crear / editar */}
      <div className="card-premium p-6 md:p-8">
        <p className="eyebrow mb-2">{editingId ? "Editar receta" : "Nueva receta"}</p>
        <h3 className="font-serif text-xl text-mars-text mb-6">
          {editingId ? "Actualizar receta" : "Agregar receta"}
        </h3>

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="label-premium">Nombre</label>
            <input
              className="input-premium mt-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-premium">Tiempo de preparación</label>
            <input
              className="input-premium mt-2"
              placeholder="Ej. 30 min"
              value={form.prepTime}
              onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-premium">Dificultad</label>
            <select
              className="input-premium mt-2"
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            >
              <option value="Fácil">Fácil</option>
              <option value="Media">Media</option>
              <option value="Difícil">Difícil</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label-premium">Porciones</label>
            <input
              type="number"
              className="input-premium mt-2"
              value={form.servings}
              onChange={(e) => setForm({ ...form, servings: e.target.value })}
              required
            />
          </div>
          <ImageUploadField
            key={editingId ?? "new"}
            value={form.image}
            onChange={(publicId) => setForm({ ...form, image: publicId })}
          />
          <div className="sm:col-span-2">
            <label className="label-premium">Descripción</label>
            <textarea
              className="input-premium mt-2 min-h-[80px] resize-y"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-premium">Ingredientes (uno por línea)</label>
            <textarea
              className="input-premium mt-2 min-h-[100px] resize-y"
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
              placeholder={"200g de harina\n2 huevos\n1 taza de leche"}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-premium">Pasos de preparación (uno por línea)</label>
            <textarea
              className="input-premium mt-2 min-h-[120px] resize-y"
              value={form.steps}
              onChange={(e) => setForm({ ...form, steps: e.target.value })}
              placeholder={"Mezcla los ingredientes secos\nAgrega los líquidos\nHornea 25 minutos"}
              required
            />
          </div>

          {error && (
            <p className="sm:col-span-2 text-sm text-red-400/90 bg-red-950/30 border border-red-900/40 rounded-md px-4 py-3">
              {error}
            </p>
          )}

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary btn-hero">
              {editingId ? "Guardar cambios" : "Crear receta"}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="btn-secondary btn-hero">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla de recetas */}
      <div className="card-premium overflow-hidden">
        <div className="p-6 md:p-8 border-b border-white/[0.06]">
          <p className="eyebrow mb-2">Catálogo</p>
          <h3 className="font-serif text-xl text-mars-text">Recetas ({recipes.length})</h3>
        </div>

        {loading ? (
          <p className="p-8 text-mars-muted text-sm text-center">Cargando...</p>
        ) : recipes.length === 0 ? (
          <p className="p-8 text-mars-muted text-sm text-center">No hay recetas. Usa el formulario para agregar.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] text-mars-muted text-left">
                  <th className="px-6 py-4 font-medium tracking-wide">Imagen</th>
                  <th className="px-6 py-4 font-medium tracking-wide">Nombre</th>
                  <th className="px-6 py-4 font-medium tracking-wide">Tiempo</th>
                  <th className="px-6 py-4 font-medium tracking-wide">Dificultad</th>
                  <th className="px-6 py-4 font-medium tracking-wide text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {recipes.map((r) => (
                  <tr key={r._id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <img
                        src={getImageUrl(r.image, 80)}
                        alt={r.name}
                        className="w-12 h-12 rounded object-cover border border-white/[0.06]"
                      />
                    </td>
                    <td className="px-6 py-4 text-mars-text">{r.name}</td>
                    <td className="px-6 py-4 text-mars-gold">{r.prepTime}</td>
                    <td className="px-6 py-4 text-mars-muted">{r.difficulty}</td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => startEdit(r)}
                        className="text-mars-gold hover:text-mars-gold-light text-xs tracking-wider uppercase transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r._id)}
                        className="text-red-400/80 hover:text-red-400 text-xs tracking-wider uppercase transition-colors"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
