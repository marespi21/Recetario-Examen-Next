// API de registro — crea el usuario y envía el correo de bienvenida.

import { NextResponse } from "next/server";
import { createUser } from "@/services/userService";
import { sendWelcomeEmail } from "@/services/emailService";

export async function POST(request: Request) {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
        return NextResponse.json({ error: "Faltan datos obligatorios" }, { status: 400 });
    }

    try {
        const user = await createUser(name, email, password);
        await sendWelcomeEmail(user.email, user.name);
        return NextResponse.json({ ok: true });
    } catch (error) {
        const message = error instanceof Error ? error.message : "No se pudo crear la cuenta";
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
