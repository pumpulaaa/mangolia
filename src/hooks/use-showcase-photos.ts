import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "magnolia_showcase_photo_overrides_v1";
const MAX_DIMENSION = 1400;

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const src = typeof reader.result === "string" ? reader.result : "";
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export function useShowcasePhotos() {
  const [overrides, setOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setOverrides(parsed as Record<string, string>);
        }
      }
    } catch {
      // Ignore malformed browser storage
    }
  }, []);

  const persist = useCallback((next: Record<string, string>) => {
    setOverrides(next);
    try {
      if (Object.keys(next).length === 0) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
    } catch {
      // Keep in-memory override even if browser storage quota is reached
    }
  }, []);

  const replacePhoto = useCallback(
    async (slotId: string, file: File) => {
      if (!file.type.startsWith("image/")) {
        throw new Error("Please select an image file (JPG, PNG, or WebP).");
      }
      const dataUrl = await compressImageToDataUrl(file);
      persist({ ...overrides, [slotId]: dataUrl });
    },
    [overrides, persist],
  );

  const resetPhoto = useCallback(
    (slotId: string) => {
      const next = { ...overrides };
      delete next[slotId];
      persist(next);
    },
    [overrides, persist],
  );

  const resetAll = useCallback(() => {
    persist({});
  }, [persist]);

  const getPhoto = useCallback(
    (slotId: string, fallback: string) => overrides[slotId] ?? fallback,
    [overrides],
  );

  const hasOverride = useCallback((slotId: string) => Boolean(overrides[slotId]), [overrides]);

  return {
    getPhoto,
    replacePhoto,
    resetPhoto,
    resetAll,
    hasOverride,
    overrideCount: Object.keys(overrides).length,
  };
}