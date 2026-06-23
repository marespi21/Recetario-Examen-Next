import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { getImageUrl } from "@/lib/imageUrl";

const categories = [
  { title: "Desayunos", subtitle: "Empieza bien el día", image: "recetario/avena" },
  { title: "Platos fuertes", subtitle: "Para el almuerzo o la cena", image: "recetario/curry" },
  { title: "Postres", subtitle: "El toque dulce", image: "recetario/brownie" },
  { title: "Comida rápida", subtitle: "Rico y sin complicarte", image: "recetario/tacos" },
];

export default function CategoriesSection() {
  return (
    <section className="landing-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader eyebrow="Categorías" title="Para cada momento del día" subtitle="Encuentra la receta perfecta según lo que tengas ganas de cocinar." align="center" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {categories.map((cat) => (
            <Link key={cat.title} href="#catalogo" className="group block">
              <article className="card-premium overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img src={getImageUrl(cat.image, 500)} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-mars-bg via-mars-bg/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="eyebrow text-[0.625rem] mb-2 opacity-80">{cat.subtitle}</p>
                    <h3 className="font-serif text-xl text-mars-text">{cat.title}</h3>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
