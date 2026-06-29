export const getOptimizedImageUrl = (src: string, width: number, quality = 65) => {
  if (!src.startsWith("http")) return src;

  try {
    const url = new URL(src);

    if (url.hostname.includes("images.unsplash.com")) {
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", String(quality));
      url.searchParams.set("auto", "format");
      url.searchParams.set("fit", "crop");
    }

    return url.toString();
  } catch {
    return src;
  }
};