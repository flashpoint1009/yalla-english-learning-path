// Farida's recordings and photos stay on the published site; a native build only
// bundles the app code, so relative asset paths must be resolved against that origin.
const PUBLISHED_ORIGIN = "https://farida.storhup.com";

export function isNativeApp(): boolean {
  if (typeof window === "undefined") return false;
  const capacitor = (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(capacitor?.isNativePlatform?.());
}

export function assetUrl(path: string): string {
  return isNativeApp() ? new URL(path, PUBLISHED_ORIGIN).href : path;
}
