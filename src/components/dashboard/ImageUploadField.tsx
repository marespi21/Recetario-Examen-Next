"use client";

import { useRef, useState } from "react";
import { getImageUrl } from "@/lib/imageUrl";

type Props = {
  value: string;
  onChange: (publicId: string) => void;
};

export default function ImageUploadField({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setUploadError("Solo se permiten imágenes");
      return;
    }

    setUploadError("");
    setUploading(true);
    setPreviewUrl(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/cloudinary/recipe-image", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setUploadError(data.error || "Error al subir");
        setUploading(false);
        return;
      }

      onChange(data.publicId);
      setPreviewUrl(data.url);
    } catch {
      setUploadError("Error de conexión al subir la imagen");
    }

    setUploading(false);
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) void handleFile(file);
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  }

  const displayUrl = previewUrl || (value ? getImageUrl(value, 400) : null);

  return (
    <div className="sm:col-span-2">
      <label className="label-premium">Imagen de la receta</label>

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="mt-2 rounded-lg border border-dashed border-mars-gold/25 bg-mars-bg/50 p-6 text-center cursor-pointer transition-colors hover:border-mars-gold/45 hover:bg-mars-bg/80"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onInputChange}
        />

        {displayUrl ? (
          <div className="space-y-3">
            <img
              src={displayUrl}
              alt="Vista previa"
              className="mx-auto max-h-48 rounded-md object-cover border border-white/[0.06]"
            />
            <p className="text-mars-muted text-xs">
              {uploading ? "Subiendo a Cloudinary..." : "Clic o arrastra otra imagen para cambiar"}
            </p>
          </div>
        ) : (
          <div className="py-4">
            <p className="text-mars-text text-sm mb-1">Arrastra una foto aquí</p>
            <p className="text-mars-muted text-xs">o haz clic para seleccionar · JPG, PNG, WEBP</p>
          </div>
        )}
      </div>

      {value && !uploading && (
        <p className="mt-2 text-mars-muted text-xs">
          Cloudinary ID: <span className="text-mars-gold">{value}</span>
        </p>
      )}

      {uploadError && (
        <p className="mt-2 text-sm text-red-400/90">{uploadError}</p>
      )}
    </div>
  );
}
