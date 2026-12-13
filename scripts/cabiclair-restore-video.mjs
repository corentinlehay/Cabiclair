// Restore only the original public video, without using credentials or Git writes.
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

const url = 'https://raw.githubusercontent.com/corentinlehay/Cabiclair/adfe33fb1d0c2c669b8954d1aeea8ba4a989f9ff/hero-band.mp4';
const expected = 'ca657f974306663cb4b8b9c122ae5393d69860032c15264feca1653737fd6ac1';
const response = await fetch(url);
if (!response.ok) throw new Error(`Public download failed: HTTP ${response.status}`);
const bytes = Buffer.from(await response.arrayBuffer());
if (createHash('sha256').update(bytes).digest('hex') !== expected) {
  throw new Error('Integrity check failed; no file written');
}
await writeFile(new URL('../artifacts/cabiclair-reference/source/hero-band.mp4', import.meta.url), bytes);
console.info('Original video restored and SHA-256 verified.');
