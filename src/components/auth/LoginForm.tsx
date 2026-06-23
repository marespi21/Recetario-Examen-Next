"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, getSession } from "next-auth/react";
import AuthCard from "@/components/auth/AuthCard";
import { saveAuthToStorage } from "@/lib/sessionStorage";

export default function LoginForm() {
    const router = useRouter();
    const [email, setEmail] = useState("admin@recetario.com"); //Estados que guardaran info
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [info, setInfo] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSetupAdmin() {
        setError("");
        setInfo("");
        const res = await fetch("/api/setup-admin", { method: "POST" });
        const data = await res.json();
        if (res.ok) {
            setInfo(`Admin listo: ${data.email} / ${data.password}`);
            setEmail(data.email);
            setPassword(data.password);
        } else {
            setError(data.error || "No se pudo crear el admin");
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault(); // para evitar comportamiento por defecto de un formulario, que no recargue 
        setError(""); //quite el texto
        setInfo(""); //donde sale el mensaje de admin contraseña- user
        setLoading(true);

        try {
            const result = await signIn("credentials", {
                email: email.toLowerCase().trim(),
                password,
                redirect: false, //que se quede en la misma pagina 
            });

            if (!result || result.error || !result.ok) { //si no hay resultado o si hay un error o si la respuesta no fue ok
                setError("Correo o contraseña incorrectos");
                setLoading(false);
                return;
            }

            const session = await getSession();
            if (session?.user) { // session && session.user => null o undefined => nullish coalescing
                saveAuthToStorage({
                    loggedIn: true,
                    email: session.user.email || email,
                    name: session.user.name || "",
                    role: session.user.role || "user",
                });
            }

            router.push("/dashboard");
        } catch {
            setError("Error de conexión. Verifica que el servidor esté corriendo.");
            setLoading(false);
        }
    }

    return (
        <AuthCard
            eyebrow="Acceso exclusivo"
            title="Iniciar sesión"
            subtitle="Inicia sesión para guardar tus recetas favoritas."
            footer={
                <>
                    ¿No tienes cuenta?{" "}
                    <Link href="/register" className="text-mars-gold hover:text-mars-gold-light transition-colors">
                        Registrarse
                    </Link>
                </>
            }
        >
            <form
                className="space-y-5"
                onSubmit={(e) => {
                    e.preventDefault();
                    void handleSubmit(e);
                }}
            >
                <div>
                    <label htmlFor="email" className="label-premium">Correo</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-premium mt-2"
                        placeholder="admin@recetario.com"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="label-premium">Contraseña</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-premium mt-2"
                        placeholder="admin123"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-400/90 bg-red-950/30 border border-red-900/40 rounded-md px-4 py-3">
                        {error}
                    </p>
                )}

                {info && (
                    <p className="text-sm text-mars-gold bg-mars-gold/5 border border-mars-gold/20 rounded-md px-4 py-3">
                        {info}
                    </p>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full btn-hero disabled:opacity-60">
                    {loading ? "Cargando..." : "Iniciar sesión"}
                </button>

                <button
                    type="button"
                    onClick={handleSetupAdmin}
                    className="btn-secondary w-full btn-hero !text-[0.625rem]"
                >
                    Preparar cuenta admin demo
                </button>
            </form>
        </AuthCard>
    );
}
