const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
export const art = (file) => `${base}/art/${file}`;
