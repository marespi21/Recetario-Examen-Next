"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";

export default function RegisterForm() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const response = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();
        setLoading(false);

        if (!response.ok) {
            setError(data.error || "No se pudo crear la cuenta");
            return;
        }

        router.push("/login");
    }

    return (
        <AuthCard
            eyebrow="Únete a Recetario"
            title="Crear cuenta"
            subtitle="Crea tu cuenta y guarda tus recetas favoritas para cocinarlas cuando quieras."
            footer={
                <>
                    ¿Ya tienes cuenta?{" "}
                    <Link href="/login" className="text-mars-gold hover:text-mars-gold-light transition-colors">
                        Iniciar sesión
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="name" className="label-premium">Nombre</label>
                    <input
                        id="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input-premium mt-2"
                        placeholder="Tu nombre"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="label-premium">Correo</label>
                    <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-premium mt-2"
                        placeholder="tu@email.com"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="label-premium">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-premium mt-2"
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-400/90 bg-red-950/30 border border-red-900/40 rounded-md px-4 py-3">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full btn-hero disabled:opacity-60">
                    {loading ? "Cargando..." : "Registrarse"}
                </button>
            </form>
        </AuthCard>
    );
}
