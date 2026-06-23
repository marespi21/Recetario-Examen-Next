// Construye URLs de Cloudinary (funciona en cliente y servidor)

export function getCloudinaryUrl(publicId: string, width = 600) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    return publicId;
  }

  if (publicId.startsWith("http")) {
    return publicId;
  }

  return `https://res.cloudinary.com/${cloudName}/image/upload/w_${width},c_fill,f_auto,q_auto/${publicId}`;
}

export function getImageUrl(image: string, width?: number) {
  if (image.startsWith("http") || image.startsWith("/")) {
    return image;
  }
  return getCloudinaryUrl(image, width);
}
