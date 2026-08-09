import { useState } from "react";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File, folder = "portfolio") => {
    try {
      setUploading(true);
      setError(null);

      const formData = new FormData();
      formData.append("image", file);
      formData.append("folder", folder);

      const res = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to upload image");
      const data = await res.json();
      return data.url as string;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      setError(message);
      throw err;
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (publicId: string) => {
    try {
      const res = await fetch(`${API_URL}/api/upload/${encodeURIComponent(publicId)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete image");
    } catch (err) {
      console.error("Delete image error:", err);
    }
  };

  return { uploadImage, deleteImage, uploading, error };
}
