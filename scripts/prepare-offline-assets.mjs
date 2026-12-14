import { readFile, readdir, mkdir, writeFile, stat } from 'node:fs/promises';

// The Android app ships every Farida recording and picture inside the APK, at the
// same /__l5e/... path the website uses, so lessons work with no internet.
const root = new URL('../', import.meta.url);
const origin = process.env.FARIDA_ASSET_ORIGIN || 'https://farida.storhup.com';
const files = (await readdir(new URL('src/assets/', root))).filter(f => f.endsWith('.asset.json'));
for (const file of files) {
  const asset = JSON.parse(await readFile(new URL(`src/assets/${file}`, root), 'utf8'));
  const target = new URL(`dist${asset.url}`, root);
  try { if ((await stat(target)).size === asset.size) continue; } catch {}
  const response = await fetch(new URL(asset.url, origin));
  if (!response.ok) throw new Error(`Offline asset download failed for ${file} (${response.status}); publish Farida first. Native sync stopped.`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length !== asset.size) throw new Error(`Offline asset size mismatch for ${file}; native sync stopped.`);
  await mkdir(new URL('./', target), { recursive: true });
  await writeFile(target, bytes);
}
console.log(`Bundled ${files.length} Farida recordings and pictures for offline use.`);
