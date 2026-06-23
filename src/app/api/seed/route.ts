// esto es para no estar metiendo las recetas a mano desde el panel cada vez que reinicio la base de datos
// uso: curl -X POST http://localhost:3000/api/seed

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Recipe from "@/models/Recipe";
import { recetas } from "@/data/recetas";

export async function POST() {
    await connectDB();

    // si ya hay recetas no inserto de nuevo, sino se iba a duplicar todo cada vez que lo llamara
    const existing = await Recipe.countDocuments();
    if (existing > 0) {
        return NextResponse.json({ ok: true, message: "Ya hay recetas en la base de datos", count: existing });
    }

    const created = await Recipe.insertMany(recetas);
    return NextResponse.json({ ok: true, count: created.length });
}
