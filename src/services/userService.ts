import { connectDB } from "@/lib/mongodb";
import User, { UserRole } from "@/models/User";
import bcrypt from "bcryptjs";

function normalizeEmail(email: string) {
  return email.toLowerCase().trim();
}

export async function createUser(
  name: string,
  email: string,
  password: string,
  role: UserRole = "user"
) {
  await connectDB();
  const normalized = normalizeEmail(email);
  const existing = await User.findOne({ email: normalized });
  if (existing) throw new Error("El email ya está registrado");

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email: normalized, password: hashed, role });
  return JSON.parse(JSON.stringify(user));
}

export async function getUserByEmail(email: string) {
  await connectDB();
  return User.findOne({ email: normalizeEmail(email) });
}

// Crea o actualiza admin — siempre resetea contraseña y rol
export async function ensureAdminUser(name: string, email: string, password: string) {
  await connectDB();
  const normalized = normalizeEmail(email);
  const hashed = await bcrypt.hash(password, 10);
  const existing = await User.findOne({ email: normalized });

  if (existing) {
    existing.name = name;
    existing.role = "admin";
    existing.password = hashed;
    await existing.save();
    return JSON.parse(JSON.stringify(existing));
  }

  const user = await User.create({
    name,
    email: normalized,
    password: hashed,
    role: "admin",
  });
  return JSON.parse(JSON.stringify(user));
}
