// FASE 13: Servicio de correos
// Funciones para enviar emails desde la app.

import { getEmailTransporter } from "@/lib/email";

// Correo de bienvenida cuando alguien se registra
export async function sendWelcomeEmail(to: string, name: string) {
  const transporter = getEmailTransporter();

  if (!transporter) {
    console.log("[email] Sin EMAIL_USER/EMAIL_PASS — bienvenida no enviada a:", to);
    return { sent: false, reason: "Sin credenciales de correo" };
  }

  await transporter.sendMail({
    from: `"RECETARIO" <${process.env.EMAIL_USER}>`,
    to,
    subject: "¡Bienvenido a RECETARIO!",
    text: `Hola ${name},\n\nGracias por registrarte en RECETARIO.\nExplora todas las recetas que tenemos  y guarda tus favoritas en http://localhost:3000\n\n— El equipo Recetario`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 24px;">
        <h1 style="color: #D4AF37;">RECETARIO</h1>
        <p>Hola <strong>${name}</strong>,</p>
        <p>Gracias por registrarte. Ya puedes explorar nuestras recetas y guardar tus favoritas para cocinarlas cuando quieras.</p>
        <p><a href="http://localhost:3000" style="color: #D4AF37;">Ir al recetario</a></p>
        <p style="color: #888; font-size: 12px;">— El equipo Recetario</p>
      </div>
    `,
  });

  return { sent: true };
}
