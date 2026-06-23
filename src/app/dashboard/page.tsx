"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import SectionHeader from "@/components/ui/SectionHeader";
import UserDashboard from "@/components/dashboard/UserDashboard";
import AdminRecipesPanel from "@/components/dashboard/AdminRecipesPanel";
import { saveAuthToStorage } from "@/lib/sessionStorage";

// Dashboard con sesión del cliente — evita perder login al redirigir
export default function DashboardPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.replace("/login");
        }
    }, [status, router]);

    useEffect(() => {
        if (session?.user) {
            saveAuthToStorage({
                loggedIn: true,
                email: session.user.email || "",
                name: session.user.name || "",
                role: session.user.role || "user",
            });
        }
    }, [session]);

    if (status === "loading") {
        return (
            <div className="landing-section flex items-center justify-center min-h-[50vh]">
                <p className="text-mars-muted text-sm tracking-wider">Cargando sesión...</p>
            </div>
        );
    }

    if (!session?.user) return null;

    const { name, role } = session.user;
    const isAdmin = role === "admin";

    return (
        <div className="landing-section">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {isAdmin ? (
                    <>
                        <SectionHeader
                            eyebrow="Panel de administración"
                            title="Gestión de recetas"
                            subtitle="Crea, edita y elimina recetas del catálogo Recetario."
                        />
                        <AdminRecipesPanel />
                    </>
                ) : (
                    <UserDashboard name={name || "Usuario"} role={role || "user"} />
                )}
            </div>
        </div>
    );
}
