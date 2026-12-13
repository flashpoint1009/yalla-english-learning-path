import { readFile, mkdir, writeFile } from 'node:fs/promises';

// Android notification sounds must be packaged resources, not remote URLs.
const root = new URL('../', import.meta.url);
const asset = JSON.parse(await readFile(new URL('src/assets/farida_welcome.mp3.asset.json', root), 'utf8'));
// Publish first on a local computer; a sandbox can override this to localhost.
const url = new URL(asset.url, process.env.FARIDA_ASSET_ORIGIN || 'https://farida.storhup.com');
const response = await fetch(url);
if (!response.ok || !response.headers.get('content-type')?.startsWith('audio/')) {
  throw new Error(`Farida audio download failed (${response.status}); publish Farida first, or set FARIDA_ASSET_ORIGIN to its accessible published origin. Native sync stopped.`);
}
const bytes = new Uint8Array(await response.arrayBuffer());
if (bytes.length !== asset.size) throw new Error('Farida recording size mismatch; native sync stopped.');
const dir = new URL('android/app/src/main/res/raw/', root);
await mkdir(dir, { recursive: true });
await writeFile(new URL('farida_reminder.mp3', dir), bytes);
console.log('Prepared bundled Farida notification sound.');