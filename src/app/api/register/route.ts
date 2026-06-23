// ruta de registro, el RegisterForm le pega aca por fetch
// crea el user en mongo y de una le manda el correo de bienvenida (eso pide el enunciado)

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
        // si el envio del correo falla por lo que sea, igual ya quedo creado el usuario
        await sendWelcomeEmail(user.email, user.name);
        return NextResponse.json({ ok: true });
    } catch (error) {
        // aca cae por ejemplo si el correo ya estaba registrado
        const message = error instanceof Error ? error.message : "No se pudo crear la cuenta";
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
