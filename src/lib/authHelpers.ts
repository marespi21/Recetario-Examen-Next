import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

// Obtiene la sesión del servidor
export async function getAuthSession() {
  return getServerSession(authOptions);
}

// Verifica que el usuario sea administrador (para APIs protegidas)
export async function requireAdmin() {
  const session = await getAuthSession();
  if (!session?.user?.id || session.user.role !== "admin") {
    return null;
  }
  return session;
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "No autorizado" }, { status: 403 });
}
