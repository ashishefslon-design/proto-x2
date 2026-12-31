// तिरछी (isometric, 30°) line drawings के लिए: 3D बिंदु को SVG के x, y में बदलता है
// x दाईं-नीचे, y बाईं-नीचे, z ऊपर; u = एक इकाई कितने px
export type Pt = [number, number];
export type Shape = { d: string; kind: string };

export const iso = (u: number) => {
  const seen: Pt[] = [];
  const p = (x: number, y: number, z = 0): Pt => {
    const at: Pt = [+((x - y) * 0.866 * u).toFixed(1), +(((x + y) / 2 - z) * u).toFixed(1)];
    seen.push(at);
    return at;
  };
  const path = (points: Pt[], close = true) => `M${points.map((q) => q.join(' ')).join('L')}${close ? 'Z' : ''}`;

  // किसी ऊँचाई पर लेटा हुआ आयत
  const flat = (x0: number, x1: number, y0: number, y1: number, z: number) => path([p(x0, y0, z), p(x1, y0, z), p(x1, y1, z), p(x0, y1, z)]);
  // बाईं और दाईं तरफ़ दिखने वाली दीवारें
  const left = (x0: number, x1: number, y: number, z0: number, z1: number) => path([p(x0, y, z0), p(x1, y, z0), p(x1, y, z1), p(x0, y, z1)]);
  const right = (x: number, y0: number, y1: number, z0: number, z1: number) => path([p(x, y0, z0), p(x, y1, z0), p(x, y1, z1), p(x, y0, z1)]);
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = 'hatch'): Shape[] => [
    { d: left(x0, x1, y1, z0, z1), kind: 'face' },
    { d: right(x1, y0, y1, z0, z1), kind: 'face' },
    { d: flat(x0, x1, y0, y1, z1), kind: top },
  ];
  const line = (a: [number, number, number?], b: [number, number, number?]) => path([p(...a), p(...b)], false);

  // अब तक के सारे बिंदुओं को घेरने वाला viewBox
  const view = (pad = 2) => {
    const xs = seen.map((q) => q[0]), ys = seen.map((q) => q[1]);
    const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
    return { x, y, w: +(Math.max(...xs) + pad - x).toFixed(1), h: +(Math.max(...ys) + pad - y).toFixed(1) };
  };
  return { p, path, flat, left, right, box, line, view };
};
