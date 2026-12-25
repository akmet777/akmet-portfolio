const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
// next.config.mjs sets the version from the files, so new art gets a new
// address and browsers can safely keep the old one for a year.
const version = process.env.NEXT_PUBLIC_ART_VERSION;

export const art = (file) => `${base}/art/${file}${version ? `?v=${version}` : ""}`;

// Loads and decodes a picture once. It never rejects: a missing picture
// must not keep the page closed.
const loaded = new Map();
export const loadArt = (file) => {
  if (!loaded.has(file)) {
    const img = new Image();
    img.src = art(file);
    loaded.set(file, img.decode().then(() => img, () => img));
  }
  return loaded.get(file);
};
