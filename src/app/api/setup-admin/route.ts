// Crea (o resetea) una cuenta admin de demostración para probar el panel sin tocar la base de datos a mano.

import { NextResponse } from "next/server";
import { ensureAdminUser } from "@/services/userService";

const ADMIN_NAME = "Admin Recetario";
const ADMIN_EMAIL = "admin@recetario.com";
const ADMIN_PASSWORD = "admin123";

export async function POST() {
    await ensureAdminUser(ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD);
    return NextResponse.json({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
}
