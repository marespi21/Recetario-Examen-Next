// FASE 13: Configuración de correo con Nodemailer
// Es como configurar el "servicio de paquetería" para enviar emails.

import nodemailer from "nodemailer";

// Crea el transportador de correo (conexión con Gmail u otro SMTP)
export function getEmailTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  // Si no hay credenciales, devolvemos null (no rompemos la app)
  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}
