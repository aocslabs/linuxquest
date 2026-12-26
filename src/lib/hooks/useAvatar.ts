"use client";

import { useMutation } from "@tanstack/react-query";
import { tulis } from "@/lib/simpan";
import { useUserStore } from "@/lib/store";

// Resize an image File to a small square data-URL via canvas (no upload needed).
function toSmallDataUrl(file: File, size = 128): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas tidak didukung"));
      // cover-crop to a square
      const s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => reject(new Error("Gagal membaca gambar"));
    img.src = URL.createObjectURL(file);
  });
}

// Avatar = a resized data-URL, kept in the player's own browser.
export function useUploadAvatar() {
  return useMutation({
    mutationFn: async (file: File) => {
      const avatar_url = await toSmallDataUrl(file);
      tulis("avatar", avatar_url);
      useUserStore.setState((s) => ({ user: s.user && { ...s.user, avatar: avatar_url } }));
    },
  });
}
