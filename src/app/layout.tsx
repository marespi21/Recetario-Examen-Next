import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./global.css";
import Providers from "@/components/Providers";
import AppShell from "@/components/AppShell";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
    title: "RECETARIO · Recetas Gourmet",
    description: "Catálogo de recetas con favoritos guardados para cocinar cuando quieras",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
            <body className={`${geistSans.variable} ${playfair.variable} antialiased app-shell`}>
                <Providers>
                    <AppShell>{children}</AppShell>
                </Providers>
            </body>
        </html>
    );
}
