import { KeepsakeConfig } from '../types/keepsake';

const HASH_PREFIX = '#gift=';

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLength));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeGiftLink(config: KeepsakeConfig): string {
  const payload = {
    b: config.bestieName.trim(),
    s: config.senderName.trim(),
    n: config.nickname.trim(),
    j: config.insideJoke.trim(),
    l: 'english',
    t: config.goldenSurpriseTitle.trim(),
    d: config.goldenSurpriseDetail.trim(),
    c: config.customLetter.trim(),
    g: config.customJarNote.trim(),
  };
  const encoded = utf8ToBase64Url(JSON.stringify(payload));
  const url = `${window.location.origin}${window.location.pathname}${HASH_PREFIX}${encoded}`;
  return url;
}

export function decodeGiftFromHash(): Partial<KeepsakeConfig> | null {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
    const raw = hash.slice(HASH_PREFIX.length);
    if (!raw) return null;
    const parsed = JSON.parse(base64UrlToUtf8(raw)) as {
      b?: unknown;
      s?: unknown;
      n?: unknown;
      j?: unknown;
      l?: unknown;
      t?: unknown;
      d?: unknown;
      c?: unknown;
      g?: unknown;
    };
    const result: Partial<KeepsakeConfig> = {};
    if (typeof parsed.b === 'string' && parsed.b.trim()) result.bestieName = parsed.b.slice(0, 48);
    if (typeof parsed.s === 'string' && parsed.s.trim()) result.senderName = parsed.s.slice(0, 48);
    if (typeof parsed.n === 'string' && parsed.n.trim()) result.nickname = parsed.n.slice(0, 40);
    if (typeof parsed.j === 'string' && parsed.j.trim()) result.insideJoke = parsed.j.slice(0, 140);
    result.language = 'english';
    if (typeof parsed.t === 'string' && parsed.t.trim()) {
      result.goldenSurpriseTitle = parsed.t.slice(0, 80);
    }
    if (typeof parsed.d === 'string' && parsed.d.trim()) {
      result.goldenSurpriseDetail = parsed.d.slice(0, 220);
    }
    if (typeof parsed.c === 'string' && parsed.c.trim()) result.customLetter = parsed.c.slice(0, 1600);
    if (typeof parsed.g === 'string' && parsed.g.trim()) result.customJarNote = parsed.g.slice(0, 220);
    return Object.keys(result).length > 0 ? result : null;
  } catch {
    return null;
  }
}
