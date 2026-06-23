"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { clearAuthStorage } from "@/lib/sessionStorage";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  async function handleLogout() {
    clearAuthStorage();
    await signOut({ redirect: false });
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-mars-bg/80 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10 py-5 md:py-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="group flex flex-col gap-0.5 no-underline mr-auto">
            <span className="flex items-baseline gap-2">
              <span className="font-serif text-xl md:text-2xl text-mars-gold tracking-[0.14em] font-semibold transition-colors group-hover:text-mars-gold-light">
                RECETARIO
              </span>
            </span>
            <span className="hidden sm:block w-8 h-px bg-mars-gold/30 group-hover:w-12 transition-all duration-500" />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link href="/" className="nav-link">Inicio</Link>
            <Link href="/#catalogo" className="nav-link">Recetas</Link>
            {session?.user && (
              <Link href="/dashboard" className="nav-link">Mi panel</Link>
            )}
            <Link href="/favorites" className="nav-link">Favoritos</Link>
          </div>

          {session?.user ? (
            <div className="flex items-center gap-3 ml-2">
              <span className="text-mars-muted text-xs tracking-wide hidden lg:inline">
                {session.user.name}
                {session.user.role === "admin" && (
                  <span className="text-mars-gold ml-1">· Admin</span>
                )}
              </span>
              <button type="button" onClick={handleLogout} className="nav-link">Cerrar sesión</button>
            </div>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <Link href="/login" className="btn-secondary !px-4 !py-2 !text-[0.6875rem] hidden sm:inline-flex">
                Iniciar sesión
              </Link>
              <Link href="/register" className="btn-primary !px-4 !py-2 !text-[0.6875rem]">
                Registrarse
              </Link>
            </div>
          )}
        </div>

        <div className="flex md:hidden items-center gap-1 mt-4 pt-4 border-t border-white/[0.04]">
          <Link href="/" className="nav-link">Inicio</Link>
          <Link href="/#catalogo" className="nav-link">Recetas</Link>
          {session?.user && (
            <Link href="/dashboard" className="nav-link">Mi panel</Link>
          )}
          <Link href="/favorites" className="nav-link">Favoritos</Link>
        </div>
      </nav>
    </header>
  );
}
