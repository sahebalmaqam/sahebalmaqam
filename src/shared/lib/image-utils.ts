'use client';

/**
 * Resize a client-side data URL image to reduce payload before sending.
 * Returns the original data URL on error or if no resize is needed.
 */
export function resizeDataUrl(
  dataUrl: string,
  maxDim: number,
  quality = 0.85,
): Promise<string> {
  return new Promise((resolve) => {
    if (dataUrl.length > 10 * 1024 * 1024) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
