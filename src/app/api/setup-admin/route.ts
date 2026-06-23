// esto es solo pa no tener que entrar a mongo a mano y crear el admin manualmente
// el boton "preparar cuenta admin demo" del login le pega aca y listo, ya queda el admin creado

import { NextResponse } from "next/server";
import { ensureAdminUser } from "@/services/userService";

const ADMIN_NAME = "Admin Recetario";
const ADMIN_EMAIL = "admin@recetario.com";
const ADMIN_PASSWORD = "admin123";

export async function POST() {
    // si ya existe lo resetea con esta misma contraseña, si no existe lo crea
    await ensureAdminUser(ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD);
    return NextResponse.json({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
}
