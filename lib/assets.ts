const ASSETS_URL = (process.env.NEXT_PUBLIC_ASSETS_URL ?? "").replace(/\/$/, "");
const ASSETS_FOLDER = process.env.NEXT_PUBLIC_ASSETS_FOLDER ? `${process.env.NEXT_PUBLIC_ASSETS_FOLDER}/` : "";

export const assetUrl = (key: string) => `${ASSETS_URL}/${ASSETS_FOLDER}site/${key.replace(/^\//, "")}`;
