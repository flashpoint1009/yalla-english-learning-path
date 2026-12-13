import { describe, expect, test } from "bun:test";
import { assetUrl, isNativeApp } from "../src/lib/assetUrl";

const RELATIVE = "/__l5e/assets-v1/459badcc-d626-45b1-be50-f1bdcd46538a/farida_welcome.mp3";

function setWindow(value: unknown) {
  Object.defineProperty(globalThis, "window", { value, configurable: true, writable: true });
}

describe("Farida asset URLs", () => {
  test("browser keeps the relative published path", () => {
    setWindow({});
    expect(isNativeApp()).toBe(false);
    expect(assetUrl(RELATIVE)).toBe(RELATIVE);
  });

  test("native build resolves the path against the published site", () => {
    setWindow({ Capacitor: { isNativePlatform: () => true } });
    expect(isNativeApp()).toBe(true);
    expect(assetUrl(RELATIVE)).toBe(`https://farida.storhup.com${RELATIVE}`);
  });
});
