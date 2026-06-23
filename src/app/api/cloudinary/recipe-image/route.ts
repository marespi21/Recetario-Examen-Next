// esto lo llama el ImageUploadField del panel de admin cuando arrastras una foto
// recibe el archivo, lo sube a cloudinary y devuelve el public_id pa guardarlo en la receta

import { NextResponse } from "next/server";
import { cloudinary } from "@/lib/cloudinary";
import { requireAdmin, unauthorizedResponse } from "@/lib/authHelpers";

export async function POST(request: Request) {
    const session = await requireAdmin();
    if (!session) return unauthorizedResponse();

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
        return NextResponse.json({ error: "Falta el archivo" }, { status: 400 });
    }

    // cloudinary necesita un buffer, no el File de javascript tal cual
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // el upload_stream de cloudinary funciona con callback, por eso lo envuelvo en una promesa
    // asi puedo usar await como en el resto del codigo
    const result = await new Promise<{ public_id: string; secure_url: string }>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "recetario" },
            (error, uploadResult) => {
                if (error || !uploadResult) reject(error);
                else resolve(uploadResult as { public_id: string; secure_url: string });
            }
        );
        uploadStream.end(buffer);
    });

    return NextResponse.json({ publicId: result.public_id, url: result.secure_url });
}
