/**
 * A small QR Code encoder (ISO/IEC 18004, model 2), written here so the print
 * kit needs no dependency. Byte mode only, versions 1 to 10, which is enough
 * for a UTM-tagged URL of up to 213 bytes at level M (271 at level L).
 *
 * The structure follows the public-domain reference algorithm by Project
 * Nayuki. Output was checked by decoding rendered codes with macOS Vision;
 * see the report in Marketing/Overview before changing anything here.
 */
export type QrLevel = 'L' | 'M' | 'Q' | 'H';

/** `true` is a dark module. Indexed [row][column], without the quiet zone. */
export type QrMatrix = boolean[][];

export interface QrCode {
  version: number;
  level: QrLevel;
  mask: number;
  size: number;
  modules: QrMatrix;
}

const MAX_VERSION = 10;

// Error-correction codewords per block and number of blocks, versions 1 to 10.
const ECC_PER_BLOCK: Record<QrLevel, number[]> = {
  L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18],
  M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26],
  Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24],
  H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28],
};
const BLOCKS: Record<QrLevel, number[]> = {
  L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4],
  M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5],
  Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8],
  H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8],
};
// The two format bits that name each level.
const LEVEL_BITS: Record<QrLevel, number> = { L: 1, M: 0, Q: 3, H: 2 };

const alignmentCount = (version: number) => (version === 1 ? 0 : Math.floor(version / 7) + 2);

/** Modules left for data and error correction once function patterns are placed. */
const rawDataModules = (version: number) => {
  let result = (16 * version + 128) * version + 64;
  if (version >= 2) {
    const n = alignmentCount(version);
    result -= (25 * n - 10) * n - 55;
    if (version >= 7) result -= 36;
  }
  return result;
};

const totalCodewords = (version: number) => Math.floor(rawDataModules(version) / 8);
const dataCodewords = (version: number, level: QrLevel) => totalCodewords(version) - ECC_PER_BLOCK[level][version - 1] * BLOCKS[level][version - 1];
const countBits = (version: number) => (version < 10 ? 8 : 16);

/** Largest number of bytes that fits in this version and level. */
export const qrCapacity = (version: number, level: QrLevel) => Math.floor((dataCodewords(version, level) * 8 - 4 - countBits(version)) / 8);

export const qrMaxBytes = (level: QrLevel) => qrCapacity(MAX_VERSION, level);

/* ── Reed-Solomon over GF(2^8), polynomial 0x11D ───────── */

const gfMul = (x: number, y: number) => {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z & 0xff;
};

const rsDivisor = (degree: number) => {
  const result = new Array<number>(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMul(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = gfMul(root, 2);
  }
  return result;
};

const rsRemainder = (data: number[], divisor: number[]) => {
  const result = new Array<number>(divisor.length).fill(0);
  for (const byte of data) {
    const factor = byte ^ (result.shift() as number);
    result.push(0);
    divisor.forEach((coef, i) => {
      result[i] ^= gfMul(coef, factor);
    });
  }
  return result;
};

/* ── Data stream ───────────────────────────────────────── */

const toUtf8 = (text: string) => Array.from(new TextEncoder().encode(text));

const buildDataCodewords = (bytes: number[], version: number, level: QrLevel) => {
  const capacityBits = dataCodewords(version, level) * 8;
  const bits: number[] = [];
  const push = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  push(0b0100, 4); // byte mode
  push(bytes.length, countBits(version));
  for (const b of bytes) push(b, 8);
  push(0, Math.min(4, capacityBits - bits.length)); // terminator
  push(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < capacityBits; pad ^= 0xec ^ 0x11) push(pad, 8);

  const out: number[] = [];
  for (let i = 0; i < bits.length; i += 8) out.push(bits.slice(i, i + 8).reduce((acc, bit) => (acc << 1) | bit, 0));
  return out;
};

/** Split into blocks, add error correction to each, then interleave. */
const addErrorCorrection = (data: number[], version: number, level: QrLevel) => {
  const numBlocks = BLOCKS[level][version - 1];
  const eccLen = ECC_PER_BLOCK[level][version - 1];
  const raw = totalCodewords(version);
  const numShort = numBlocks - (raw % numBlocks);
  const shortLen = Math.floor(raw / numBlocks);
  const divisor = rsDivisor(eccLen);

  const blocks: number[][] = [];
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dat = data.slice(k, k + shortLen - eccLen + (i < numShort ? 0 : 1));
    k += dat.length;
    const ecc = rsRemainder(dat, divisor);
    if (i < numShort) dat.push(0); // placeholder so every block has the same length
    blocks.push(dat.concat(ecc));
  }

  const result: number[] = [];
  for (let i = 0; i < blocks[0].length; i++) {
    blocks.forEach((block, j) => {
      if (i !== shortLen - eccLen || j >= numShort) result.push(block[i]);
    });
  }
  return result;
};

/* ── Matrix ────────────────────────────────────────────── */

const alignmentPositions = (version: number, size: number) => {
  if (version === 1) return [];
  const n = alignmentCount(version);
  const step = Math.ceil((version * 4 + 4) / (n * 2 - 2)) * 2;
  const result = [6];
  for (let pos = size - 7; result.length < n; pos -= step) result.splice(1, 0, pos);
  return result;
};

const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

const penalty = (m: QrMatrix) => {
  const size = m.length;
  let score = 0;
  let dark = 0;
  const lines: boolean[][] = [];
  for (let i = 0; i < size; i++) {
    lines.push(m[i]);
    lines.push(m.map((row) => row[i]));
  }
  for (const line of lines) {
    // Runs of five or more of one color.
    let run = 1;
    for (let i = 1; i <= size; i++) {
      if (i < size && line[i] === line[i - 1]) run++;
      else {
        if (run >= 5) score += run - 2;
        run = 1;
      }
    }
    // Finder-like 1:1:3:1:1 patterns with four light modules on one side.
    const s = line.map((d) => (d ? '1' : '0')).join('');
    for (const pattern of ['10111010000', '00001011101']) {
      for (let at = s.indexOf(pattern); at !== -1; at = s.indexOf(pattern, at + 1)) score += 40;
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (m[y][x]) dark++;
      if (x + 1 < size && y + 1 < size && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) score += 3;
    }
  }
  // Balance of dark and light, in 5% steps away from half.
  score += Math.floor(Math.abs((dark * 20) / (size * size) - 10)) * 10;
  return score;
};

const build = (codewords: number[], version: number, level: QrLevel, mask: number): QrMatrix => {
  const size = version * 4 + 17;
  const modules: QrMatrix = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const reserved: QrMatrix = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const set = (x: number, y: number, dark: boolean) => {
    modules[y][x] = dark;
    reserved[y][x] = true;
  };

  // Timing patterns.
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }

  // Finder patterns with their separators.
  for (const [cx, cy] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || x >= size || y < 0 || y >= size) continue;
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        set(x, y, dist !== 2 && dist !== 4);
      }
    }
  }

  // Alignment patterns, skipping the three corners that hold finders.
  const align = alignmentPositions(version, size);
  const last = align.length - 1;
  align.forEach((cy, i) => {
    align.forEach((cx, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    });
  });

  // Format information: level and mask, BCH(15,5), drawn twice.
  const formatData = (LEVEL_BITS[level] << 3) | mask;
  let rem = formatData;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const format = ((formatData << 10) | rem) ^ 0x5412;
  const fbit = (i: number) => ((format >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) set(8, i, fbit(i));
  set(8, 7, fbit(6));
  set(8, 8, fbit(7));
  set(7, 8, fbit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, fbit(i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, fbit(i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, fbit(i));
  set(8, size - 8, true);

  // Version information, BCH(18,6), for version 7 and above.
  if (version >= 7) {
    let vrem = version;
    for (let i = 0; i < 12; i++) vrem = (vrem << 1) ^ ((vrem >>> 11) * 0x1f25);
    const bits = (version << 12) | vrem;
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(a, b, dark);
      set(b, a, dark);
    }
  }

  // Codewords in the zigzag from the bottom right, masked as they are placed.
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (reserved[y][x]) continue;
        const bit = i < codewords.length * 8 ? ((codewords[i >>> 3] >>> (7 - (i & 7))) & 1) === 1 : false;
        modules[y][x] = bit !== MASKS[mask](x, y);
        i++;
      }
    }
  }
  return modules;
};

/**
 * Encode text as a QR Code. Picks the smallest version that fits and the mask
 * with the lowest penalty. Throws when the text is too long for version 10.
 */
export function encodeQr(text: string, level: QrLevel = 'M'): QrCode {
  const bytes = toUtf8(text);
  let version = 1;
  while (version <= MAX_VERSION && qrCapacity(version, level) < bytes.length) version++;
  if (version > MAX_VERSION) {
    throw new Error(`QR: ${bytes.length} bytes is too long for level ${level} (maximum ${qrMaxBytes(level)}). Shorten the URL or use level L.`);
  }
  const codewords = addErrorCorrection(buildDataCodewords(bytes, version, level), version, level);

  let best: QrCode | undefined;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const modules = build(codewords, version, level, mask);
    const score = penalty(modules);
    if (score < bestScore) {
      bestScore = score;
      best = { version, level, mask, size: modules.length, modules };
    }
  }
  return best as QrCode;
}

/** One SVG path for every dark module, in module units, offset by the quiet zone. */
export const qrPath = (modules: QrMatrix, quiet = 4) => {
  let d = '';
  modules.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < row.length && row[x + run]) run++;
      d += `M${x + quiet} ${y + quiet}h${run}v1h-${run}z`;
      x += run;
    }
  });
  return d;
};
