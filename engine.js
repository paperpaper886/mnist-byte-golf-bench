// JavaScript ports of the published classifiers. Each takes a 784-long array of
// pixels (0 to 255, row by row, light digit on black) and returns a digit.
// Every port was compared with the original program, image by image.
const golf = (() => {
  const bytes = s => Uint8Array.from(s, c => c.charCodeAt(0));

  // ---- The NumPy family: X * gradient(gradient(X)), a few low frequencies, overflowed powers
  const grad = (a, step) => {            // numpy.gradient along one axis of a 28 x 28 image
    const o = new Float64Array(784);
    for (let i = 0; i < 784; i++) {
      const k = step === 1 ? i % 28 : (i / 28) | 0;
      o[i] = k === 0 ? a[i + step] - a[i] : k === 27 ? a[i] - a[i - step] : (a[i + step] - a[i - step]) / 2;
    }
    return o;
  };
  const maps = (X, power) => {           // the six maps, indexed [p * 2 + q]
    const Z = power ? X.map(v => v ** power) : X, y = grad(Z, 28), x = grad(Z, 1);
    const across = new Float64Array(784);
    for (let i = 0; i < 784; i++) across[i] = x[i] - y[i];
    return [across, across, grad(y, 28), grad(x, 28), grad(y, 1), grad(x, 1)]
      .map(m => m.map((v, i) => v * X[i]));
  };
  const cosT = [], sinT = [];            // last axis: 28 half-spectrum samples, length 54
  for (let d = 0; d < 4; d++) for (let s = 0; s < 28; s++) {
    const w = s % 27 ? 2 : 1, t = 2 * Math.PI * s * d / 54;
    cosT.push(w * Math.cos(t)); sinT.push(w * Math.sin(t));
  }
  const cosR = [], sinR = [], cosP = [], sinP = [];
  for (let r = 0; r < 28; r++) for (let c = 0; c < 3; c++) { const t = 2 * Math.PI * r * c / 28; cosR.push(Math.cos(t)); sinR.push(Math.sin(t)); }
  for (let b = 0; b < 2; b++) for (let a = 0; a < 3; a++) for (let p = 0; p < 3; p++) for (let q = 0; q < 2; q++) { const t = 2 * Math.PI * (p * a / 3 + q * b / 2); cosP.push(Math.cos(t)); sinP.push(Math.sin(t)); }
  const features = (X, add, addX, power) => {   // irfftn(maps).T[:4, :3], flattened: 72 numbers
    const M = maps(X, power), F = new Float64Array(72);
    const re = [], im = [];              // per map: [d][c]
    for (const m of M) {
      const R = new Float64Array(12), I = new Float64Array(12);
      for (let d = 0; d < 4; d++) for (let r = 0; r < 28; r++) {
        let a = 0, b = 0;
        for (let s = 0; s < 28; s++) {
          const v = m[r * 28 + s] + add + (addX ? X[r * 28 + s] : 0);
          a += v * cosT[d * 28 + s]; b += v * sinT[d * 28 + s];
        }
        for (let c = 0; c < 3; c++) {
          const C = cosR[r * 3 + c], S = sinR[r * 3 + c];
          R[d * 3 + c] += a * C - b * S; I[d * 3 + c] += a * S + b * C;
        }
      }
      re.push(R); im.push(I);
    }
    let n = 0;
    for (let d = 0; d < 4; d++) for (let c = 0; c < 3; c++) for (let b = 0; b < 2; b++) for (let a = 0; a < 3; a++) {
      let v = 0;
      for (let p = 0; p < 3; p++) for (let q = 0; q < 2; q++) {
        const t = ((b * 3 + a) * 3 + p) * 2 + q;
        v += re[p * 2 + q][d * 3 + c] * cosP[t] - im[p * 2 + q][d * 3 + c] * sinP[t];
      }
      F[n++] = v / 9072;
    }
    return F;
  };
  let lastX, kept;                       // programs that share a set of features compute it once per image
  const numpy = (seed, o = {}) => {
    const b = bytes(seed), from = o.from ?? 11, W = [];
    for (let k = 0; k < 10; k++) W.push(Float64Array.from(b, v => {
      let w = BigInt.asIntN(64, BigInt(v) ** BigInt(from + k));
      if (o.mod) w = ((w % 57n) + 57n) % 57n;
      return Number(w);
    }));
    return X => {
      if (lastX !== X) { lastX = X; kept = {}; }
      const F = kept[`${o.add} ${o.addX} ${o.power}`] ??= features(X, o.add || 0, o.addX, o.power);
      let best = 0, low = Infinity;
      for (let k = 0; k < 10; k++) {
        let s = 0; const w = W[k];
        for (let i = 0; i < w.length; i++) s += w[i] * F[i];
        if (s < low) { low = s; best = k; }
      }
      return best;
    };
  };

  // ---- What the Jelly programs share: products, dot products, and sin(byte ** k) weights
  const mul = (a, b) => {              // Jelly keeps the unmatched tail of the longer list
    if (typeof a === 'number' && typeof b === 'number') return a * b;
    const n = Math.min(a.length, b.length), o = [];
    for (let i = 0; i < n; i++) o.push(mul(a[i], b[i]));
    return o.concat(a.slice(n), b.slice(n));
  };
  const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length && i < b.length; i++) s += a[i] * b[i]; return s; };
  const table = (rows, cols, by) => Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => Math.sin((i + 1) * (j + 1) / by)));
  const powers = idx => Array.from({ length: 10 }, (_, k) => idx.map(v => Math.sin(Number(BigInt(v) ** BigInt(k + 1)))));
  const top = scores => { let best = 0; scores.forEach((s, k) => { if (s > scores[best]) best = k; }); return best; };
  const grid = X => Array.from({ length: 28 }, (_, i) => Array.from(X.slice(i * 28, i * 28 + 28)));
  const squeeze = (P, B) => {            // sine waves across, then down
    const once = B.map(b => P.map(m => m.map(l => dot(l, b)))), F = [];
    for (const b of B) for (const o of once) for (const l of o) F.push(dot(l, b));
    return F;
  };

  // ---- The 128 and 130-byte programs with shared weights: straighten, multiply gradients, sine features, sin(byte ** k) weights
  const jelly = idx => {
    const r = Array.from({ length: 29 }, (_, i) => (i - 14) / 3);
    const W = powers(idx), B = table(5, 28, 10);
    const slope = l => { const o = []; for (let i = 0; i + 2 < l.length; i++) o.push(l[i + 1] - l[i] + (l[i + 2] - l[i + 1])); return o; };
    // trace keeps the steps in between: the straightened image, its edges, 64 numbers, 10 scores
    const trace = X => {
      const rows = grid(X);
      const total = X.reduce((a, b) => a + b, 0);
      if (!total) return null;
      const skew = dot(rows.map(l => dot(l, r)), r);
      const shifts = rows.map((_, i) => Math.floor(skew * r[i] / total));
      const Y = rows.map((l, i) => { const s = ((shifts[i] % 28) + 28) % 28; return l.slice(s).concat(l.slice(0, s)); });
      const gx = Y.slice(1).map(slope); gx.push([]);
      const cols = Array.from({ length: 27 }, (_, c) => slope(Y.map(l => l[c + 1])));
      const gy = Array.from({ length: 26 }, (_, i) => cols.map(l => l[i]));
      const F = squeeze([mul(gx, gx), mul(gx, gy), mul(gy, gy)], B);
      const scores = W.map(w => dot(w, F));
      const edges = new Float64Array(784);
      for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) edges[(y + 1) * 28 + x + 1] = Math.hypot(gx[y][x], gy[y][x]);
      return { shifts, straight: Y.flat(), edges, numbers: F.slice(0, 64), scores };
    };
    const read = X => {
      const t = trace(X); return t ? top(t.scores) : 0;
    };
    read.trace = trace;
    return read;
  };

  // ---- The 96-byte program: no straightening. Each gradient is a step of two pixels, summed over two neighbours
  const jellySmall = idx => {
    const W = powers(idx), B = table(5, 28, 11), n26 = [...Array(26).keys()], n27 = [...Array(27).keys()];
    return X => {
      const x = (r, c) => X[r * 28 + c];
      const down = n27.map(c => n26.map(r => x(r + 1, c + 1) + x(r + 2, c + 1) - x(r, c + 1) - x(r + 1, c + 1)));
      const along = n26.map(c => n27.map(r => x(r + 1, c + 1) + x(r + 1, c + 2) - x(r + 1, c) - x(r + 1, c + 1)));
      const F = squeeze([mul(down, down), mul(down, along), mul(along, along)], B);
      return top(W.map(w => dot(w, F)));
    };
  };

  // ---- The 97% programs: a wider gradient, six sine waves, and a slant divided by a constant or by the ink
  const pairs = a => a.slice(1).map((l, i) => l.map((v, k) => a[i][k] + v)), steps = l => l.slice(1).map((v, i) => v - l[i]);
  const wide = (sums, B) => {            // rows already added in pairs: add columns in pairs, multiply gradients, sine features
    const T = pairs(Array.from({ length: 28 }, (_, c) => sums.map(l => l[c])));
    const gx = T.slice(1).map((l, i) => l.map((v, k) => v - T[i][k])); gx.push(T[26]);
    const gy = T.map(steps);
    const z = B.map(b => [mul(gx, gx), mul(gx, gy), mul(gy, gy)].map(m => B[0].map((_, r) => dot(m.map(l => l[r] ?? 0), b))));
    const F = []; for (const o of z) for (const l of o) for (const b of B) F.push(dot(l, b));
    return F;
  };
  let lastWide, keptWide;                // the 126 and 128-byte programs share their features
  const jellyWide = (idx, ink) => {
    const W = powers(idx), B = table(6, 28, 11), axis = Array.from({ length: 29 }, (_, i) => i - 14);
    return X => {
      const rows = grid(X), total = ink ? ink * X.reduce((a, b) => a + b, 0) : 1e6;
      if (!total) return 0;
      if (lastWide !== X) { lastWide = X; keptWide = {}; }
      const features = () => {
        const skew = dot(rows.map(l => dot(l, axis)), axis), shifts = axis.map(a => Math.floor(skew * a / total));
        const Y = rows.map((l, i) => { const s = ((shifts[i] % 28) + 28) % 28; return l.slice(s).concat(l.slice(0, s)); });
        const sums = pairs(Y); sums.push(Y[27].map(v => v + shifts[28]));      // the 29th shift has no row, so Jelly adds it to the last one
        return wide(sums, B);
      };
      const F = keptWide[ink || 0] ??= features();
      return top(W.map(w => dot(w, F)));
    };
  };

  // ---- The 88-byte program: the same without the slant, and five sine waves
  const jellyPlain = idx => {
    const W = powers(idx), B = table(5, 28, 11);
    return X => { const F = wide(pairs(grid(X)), B); return top(W.map(w => dot(w, F))); };
  };

  // ---- The 48-byte program: the features are built into the \u03bbM interpreter, which works in 32-bit floats
  const lambdaM = idx => {
    const f = Math.fround, { sqrt, abs, min, max } = Math, r2 = f(sqrt(2)), step = f(0.7);
    const W = Array.from({ length: 10 }, (_, k) => idx.map(v => Number(BigInt.asIntN(64, BigInt(v) ** BigInt(11 + k)))));
    const cells = Array.from({ length: 13 }, (_, j) => [f((2 * j % 5 - 2) * step), f((((2 * j / 5) | 0) - 2) * step)]);
    return X => {
      let mass = 0, mx = 0, my = 0, xx = 0, xy = 0, yy = 0;
      for (let i = 0; i < 784; i++) {
        const x = i % 28, y = (i / 28) | 0, v = X[i];
        mass = f(mass + v); mx = f(mx + v * x); my = f(my + v * y); xx = f(xx + v * x * x); xy = f(xy + v * x * y); yy = f(yy + v * y * y);
      }
      mass = max(mass, 1);
      const cx = f(mx / mass), cy = f(my / mass), vy = max(f(f(yy / mass) - f(cy * cy)), 1), slope = f(f(f(xy / mass) - f(cx * cy)) / vy);
      const sx = f(sqrt(max(f(f(f(xx / mass) - f(cx * cx)) - f(f(slope * slope) * vy)), 5))), sy = f(sqrt(vy)), H = new Float32Array(52);
      for (let y = 1; y < 27; y++) for (let x = 1; x < 27; x++) {
        const i = y * 28 + x, dx = X[i + 1] - X[i - 1], dy = X[i + 28] - X[i - 28]; if (!dx && !dy) continue;
        const gx = f(dx * sx), gy = f(f(dy + f(slope * dx)) * sy), d = f(abs(gx) - abs(gy)), slant = f(min(abs(gx), abs(gy)) * r2), at = f(gx * gy) > 0 ? 1 : 3;
        const v = f(y - cy), u = f(f(f(x - cx) - f(slope * v)) / sx), q = f(v / sy);
        for (let j = 0; j < 13; j++) {
          const w = f(max(f(1 - abs(f(u - cells[j][0]))), 0) * max(f(1 - abs(f(q - cells[j][1]))), 0)); if (!w) continue;
          H[j * 4 + (d > 0 ? 0 : 2)] += f(w * abs(d)); H[j * 4 + at] += f(w * slant);
        }
      }
      let norm = 0; for (const h of H) norm = f(norm + h);
      norm = max(f(sqrt(norm)), f(1e-4));
      const F = [];
      for (let j = 0; j < 13; j++) {
        const h = Array.from(H.slice(j * 4, j * 4 + 4), v => f(f(sqrt(v)) / norm)), sum = f(f(f(h[0] + h[1]) + h[2]) + h[3]), [a, b, c, d] = h.map(v => f(v - f(0.1875 * sum)));
        if (j === 0 || j === 2 || j === 6 || j === 10 || j === 12) F.push(f(f(f(f(a - b) + c) - d) * 0.5), f(f(f(f(a + b) - c) - d) * 0.5), f(f(f(f(a - b) - c) + d) * 0.5));
        else F.push(a, b, c, d);
      }
      let best = 0, low = Infinity;
      W.forEach((w, k) => { let s = 0; for (let i = 0; i < 47; i++) s += w[i] * F[i]; if (s < low) { low = s; best = k; } });
      return best;
    };
  };
  return { numpy, jelly, jellySmall, jellyWide, jellyPlain, lambdaM };
})();
if (typeof module !== 'undefined') module.exports = golf;
