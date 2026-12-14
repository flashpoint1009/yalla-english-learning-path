// Farida's recordings and pictures live at /__l5e/... on the website, and the
// Android build copies the same files into the app (scripts/prepare-offline-assets.mjs),
// so one relative path works online in the browser and offline inside the app.
export function isNativeApp(): boolean {
  if (typeof window === "undefined") return false;
  const capacitor = (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(capacitor?.isNativePlatform?.());
}

export function assetUrl(path: string): string {
  return path;
}
