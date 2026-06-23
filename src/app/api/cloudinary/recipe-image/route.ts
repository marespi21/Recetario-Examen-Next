// Sube la imagen de una receta a Cloudinary (solo admin, usado desde el panel).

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

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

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
