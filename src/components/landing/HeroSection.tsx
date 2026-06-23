import Link from "next/link";
import { getImageUrl } from "@/lib/imageUrl";

type Props = {
  featuredImage?: string;
};

export default function HeroSection({ featuredImage }: Props) {
  const imageSrc = featuredImage ? getImageUrl(featuredImage, 640) : "/globe.svg";

  return (
    <section className="relative overflow-hidden pt-8 pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-16">
      <div className="gold-glow -top-32 left-0 w-[480px] h-[320px] opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center lg:items-start">
          <div className="lg:col-span-7 xl:col-span-7 lg:pt-4 xl:pt-6">
            <p className="eyebrow hero-animate hero-delay-1 mb-6 md:mb-7">Cocina con nosotros</p>

            <h1 className="font-serif text-[2.5rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-semibold text-mars-text leading-[1.08] tracking-tight hero-animate hero-delay-2 max-w-2xl">
              Recetas que{" "}
              <span className="text-mars-gold italic font-medium block sm:inline mt-1 sm:mt-0">
                enamoran
              </span>
            </h1>

            <p className="mt-6 md:mt-7 text-mars-muted text-base md:text-lg font-light leading-[1.85] max-w-lg hero-animate hero-delay-3">
              Una colección de recetas paso a paso para sorprender en cada comida, desde lo simple hasta lo elaborado.
            </p>

            <div className="mt-8 md:mt-9 flex flex-wrap gap-3 md:gap-4 hero-animate hero-delay-4">
              <Link href="#catalogo" className="btn-primary btn-hero">Ver recetas</Link>
              <Link href="/register" className="btn-secondary btn-hero">Crear cuenta</Link>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-5 hero-animate hero-delay-3">
            <div className="flex justify-center lg:justify-end lg:pt-4 px-4 lg:px-6 xl:px-8">
              <div className="relative w-full max-w-[240px] sm:max-w-[260px] md:max-w-[280px] lg:max-w-[300px] xl:max-w-[320px]">
                <div className="absolute -inset-6 gold-glow opacity-20 rounded-2xl pointer-events-none" />
                <div className="relative p-3 md:p-4 rounded-xl border border-mars-gold/12 bg-mars-surface/40">
                  <div className="relative rounded-lg overflow-hidden border border-white/[0.06] shadow-[0_16px_48px_rgba(0,0,0,0.35)]">
                    <img src={imageSrc} alt="Receta destacada" className="w-full aspect-[3/4] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-mars-bg/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <p className="mt-3 text-center text-[0.625rem] tracking-[0.2em] uppercase text-mars-muted/80 font-light">
                    Selección del chef
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
