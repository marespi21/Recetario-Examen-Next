import Link from "next/link";

type Props = {
  name: string;
  role: "admin" | "user";
};

export default function UserDashboard({ name, role }: Props) {
  return (
    <>
      <div className="mb-8 md:mb-10 lg:mb-12 max-w-2xl">
        <p className="eyebrow mb-4">Mi cuenta</p>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-mars-text tracking-tight leading-tight">
          Bienvenido, {name}
        </h2>
        <p className="mt-3 md:mt-4 text-mars-muted text-base font-light">
          Rol: <span className="text-mars-gold capitalize">{role}</span>
        </p>
        <div className="mt-4 md:mt-5 h-px w-12 bg-mars-gold/40" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
        <Link href="/#catalogo" className="card-premium p-6 md:p-8 block no-underline group">
          <p className="eyebrow text-[0.625rem] mb-3">Explorar</p>
          <h3 className="font-serif text-xl text-mars-text group-hover:text-mars-gold-light transition-colors">
            Ver catálogo
          </h3>
          <p className="text-mars-muted text-sm font-light mt-2">Descubre nuestras recetas.</p>
        </Link>
        <Link href="/favorites" className="card-premium p-6 md:p-8 block no-underline group">
          <p className="eyebrow text-[0.625rem] mb-3">Guardados</p>
          <h3 className="font-serif text-xl text-mars-text group-hover:text-mars-gold-light transition-colors">Favoritos</h3>
          <p className="text-mars-muted text-sm font-light mt-2">Tus recetas favoritas en un solo lugar.</p>
        </Link>
      </div>
    </>
  );
}
