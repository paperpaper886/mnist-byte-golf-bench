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
  const maps = X => {                    // the six maps, indexed [p * 2 + q]
    const y = grad(X, 28), x = grad(X, 1);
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
  const features = (X, add, addX) => {   // irfftn(maps).T[:4, :3], flattened: 72 numbers
    const M = maps(X), F = new Float64Array(72);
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
          const t = 2 * Math.PI * r * c / 28, C = Math.cos(t), S = Math.sin(t);
          R[d * 3 + c] += a * C - b * S; I[d * 3 + c] += a * S + b * C;
        }
      }
      re.push(R); im.push(I);
    }
    let n = 0;
    for (let d = 0; d < 4; d++) for (let c = 0; c < 3; c++) for (let b = 0; b < 2; b++) for (let a = 0; a < 3; a++) {
      let v = 0;
      for (let p = 0; p < 3; p++) for (let q = 0; q < 2; q++) {
        const t = 2 * Math.PI * (p * a / 3 + q * b / 2);
        v += re[p * 2 + q][d * 3 + c] * Math.cos(t) - im[p * 2 + q][d * 3 + c] * Math.sin(t);
      }
      F[n++] = v / 9072;
    }
    return F;
  };
  let lastX, lastF;
  const numpy = (seed, o = {}) => {
    const b = bytes(seed), from = o.from ?? 11, W = [];
    for (let k = 0; k < 10; k++) W.push(Float64Array.from(b, v => {
      let w = BigInt.asIntN(64, BigInt(v) ** BigInt(from + k));
      if (o.mod) w = ((w % 57n) + 57n) % 57n;
      return Number(w);
    }));
    return X => {
      let F;
      if (o.add || o.addX) F = features(X, o.add || 0, o.addX);
      else { if (lastX !== X) { lastF = features(X, 0, false); lastX = X; } F = lastF; }
      let best = 0, low = Infinity;
      for (let k = 0; k < 10; k++) {
        let s = 0; const w = W[k];
        for (let i = 0; i < w.length; i++) s += w[i] * F[i];
        if (s < low) { low = s; best = k; }
      }
      return best;
    };
  };

  // ---- The Jelly program: straighten, multiply gradients, sine features, sin(byte ** k) weights
  const jelly = idx => {
    const r = Array.from({ length: 29 }, (_, i) => (i - 14) / 3);
    const W = Array.from({ length: 10 }, (_, k) => idx.map(v => Math.sin(Number(BigInt(v) ** BigInt(k + 1)))));
    const B = Array.from({ length: 5 }, (_, j) => Array.from({ length: 28 }, (_, i) => Math.sin((i + 1) * (j + 1) / 10)));
    const mul = (a, b) => {              // Jelly keeps the unmatched tail of the longer list
      if (typeof a === 'number' && typeof b === 'number') return a * b;
      const n = Math.min(a.length, b.length), o = [];
      for (let i = 0; i < n; i++) o.push(mul(a[i], b[i]));
      return o.concat(a.slice(n), b.slice(n));
    };
    const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length && i < b.length; i++) s += a[i] * b[i]; return s; };
    const slope = l => { const o = []; for (let i = 0; i + 2 < l.length; i++) o.push(l[i + 1] - l[i] + (l[i + 2] - l[i + 1])); return o; };
    // trace keeps the steps in between: the straightened image, its edges, 64 numbers, 10 scores
    const trace = X => {
      const rows = Array.from({ length: 28 }, (_, i) => Array.from(X.slice(i * 28, i * 28 + 28)));
      const total = X.reduce((a, b) => a + b, 0);
      if (!total) return null;
      const skew = dot(rows.map(l => dot(l, r)), r);
      const shifts = rows.map((_, i) => Math.floor(skew * r[i] / total));
      const Y = rows.map((l, i) => { const s = ((shifts[i] % 28) + 28) % 28; return l.slice(s).concat(l.slice(0, s)); });
      const gx = Y.slice(1).map(slope); gx.push([]);
      const cols = Array.from({ length: 27 }, (_, c) => slope(Y.map(l => l[c + 1])));
      const gy = Array.from({ length: 26 }, (_, i) => cols.map(l => l[i]));
      const P = [mul(gx, gx), mul(gx, gy), mul(gy, gy)], F = [];
      const once = B.map(b => P.map(m => m.map(l => dot(l, b))));
      for (const b of B) for (const o of once) for (const l of o) F.push(dot(l, b));
      const scores = W.map(w => dot(w, F));
      const edges = new Float64Array(784);
      for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) edges[(y + 1) * 28 + x + 1] = Math.hypot(gx[y][x], gy[y][x]);
      return { shifts, straight: Y.flat(), edges, numbers: F.slice(0, 64), scores };
    };
    const read = X => {
      const t = trace(X); if (!t) return 0;
      let best = 0; t.scores.forEach((s, k) => { if (s > t.scores[best]) best = k; });
      return best;
    };
    read.trace = trace;
    return read;
  };
  return { numpy, jelly };
})();
if (typeof module !== 'undefined') module.exports = golf;
