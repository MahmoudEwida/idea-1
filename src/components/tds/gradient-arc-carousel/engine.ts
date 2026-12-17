// Gradient Arc Carousel engine: a dependency-free WebGL2 renderer.
// Poster cards sit on a "smile" arc over a drifting warm-alabaster gradient,
// framed on the left and right edges by thick beveled refracting glass panels matching the 3D glass cube.

export type CarouselItem = {
  src: string;
  label: string; // small caption above the card
  title: string; // big caption shown on hover / for the centred card
  colors: [string, string] | [string, string, string, string]; // soft colours this card lends to the page
};
export type CarouselView = "list" | "grid";
export type CarouselOptions = {
  items: CarouselItem[];
  reducedMotion?: boolean;
  onActive?: (index: number) => void; // centred card changed
  onHover?: (index: number | null) => void; // card under the pointer changed
  onOpen?: (index: number) => void; // the centred card was clicked
  onProgress?: (fraction: number) => void; // 0..1 around the loop, every frame
  onView?: (v: CarouselView) => void; // a tap on a grid card switched back to the list
};
export type Carousel = { destroy(): void; setView(v: CarouselView): void; goTo(i: number): void; step(by: number): void; setTone(i: number): void };

const RATIO = 4.67 / 7; // card width / height
const GAP = 8; // px between cards at a 900px-tall window
const RADIUS = 20; // corner radius at a 900px-tall window
const FRICTION = 3; // how fast a flick slows down
const SNAP = 9; // how firmly the row settles on a card
const INTRO = 3; // seconds the opening reveal takes
const VISIBLE = 6.6; // cards further than this from the centre are skipped
// Grid view: each card has a fixed spot on a loose 5 x 5 board (column, row), not a tidy table.
const GRID_DESKTOP = [[1, 3], [3, 0], [0, 2], [4, 3], [2, 0], [1, 1], [3, 2], [2, 4], [4, 1]];
const GRID_MOBILE = [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2], [0, 4], [2, 4], [1, 4], [1, 5]];
const GRID_TIME = 1.2; // seconds for the arc to become the board and back
// Quiet-luxury atelier tones: Obsidian, Bronze, Stone Taupe, Deep Espresso, Warm Cashmere
export const TONES = ["#1A1918", "#7A5B43", "#7A756D", "#2E2925", "#B5A38F"];

const VERT = `#version 300 es
in vec2 a_uv;
uniform vec2 u_res;
uniform float u_d, u_w, u_h, u_pitch, u_top, u_rise;
uniform float u_grid, u_scale, u_chan, u_mag, u_bend;
uniform vec4 u_gridRect;
uniform vec2 u_warp;
out vec2 v_uv;
// height of a card at distance d from the centre: full size near the middle, 77% out at the edges
float S(float d){ float t = clamp((abs(d) - 0.8) / 1.6, 0.0, 1.0); return 1.0 - 0.23 * t * t * (3.0 - 2.0 * t); }
float ss(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
void main(){
  v_uv = a_uv;
  float hw = u_res.x * 0.5;
  float s = S(u_d); // each card keeps a flat bottom; neighbours step down in height
  float cx = u_d * u_pitch;
  float cy = u_top + u_h * S(u_d) * 0.5;
  // Tighter edge-only distortion: cards stay crisp and straight across the viewport and only tilt/stretch right near the edges
  float th = -0.15 * sign(cx) * ss(0.76, 1.06, abs(cx) / hw);
  vec2 l = vec2((a_uv.x - 0.5) * u_w, u_top + a_uv.y * u_h * s - cy);
  vec2 r = vec2(l.x * cos(th) - l.y * sin(th), l.x * sin(th) + l.y * cos(th));
  float gx = cx + r.x, gy = cy + r.y;
  float ux = gx / hw;
  float e = ss(0.76, 1.06, abs(ux));
  gx += sign(gx) * 0.08 * hw * e * e;
  float re = ss(0.80, 1.04, abs(ux));
  gy -= u_rise * re * re;
  // Subtle chromatic edge split only at the very far left and right edges
  gx += (u_chan * u_mag + u_bend * sin(a_uv.y * 3.14159)) * e;
  vec2 list = vec2(hw + gx, gy);
  // grid view: cards near the screen edge sweep outward
  vec2 q = a_uv - 0.5;
  vec2 wn = u_warp / max(length(u_warp), 0.0001);
  float f = clamp(dot(q, wn) + 0.5, 0.0, 1.0);
  vec2 grid = u_gridRect.xy + q * u_gridRect.zw + u_warp * f * f;
  float g = u_grid;
  vec2 pos = mix(list, grid, g);
  vec2 c = mix(vec2(hw + cx, cy), u_gridRect.xy, g);
  pos = c + (pos - c) * u_scale;
  gl_Position = vec4(pos.x / u_res.x * 2.0 - 1.0, 1.0 - pos.y / u_res.y * 2.0, 0.0, 1.0);
}`;

const OBJ_VERT = `#version 300 es
in vec2 a_uv;
uniform vec2 u_res, u_c;
uniform float u_s;
out vec2 v_p;
void main(){
  v_p = a_uv * 2.0 - 1.0;
  vec2 px = u_c + vec2(v_p.x, -v_p.y) * u_s;
  gl_Position = vec4(px.x / u_res.x * 2.0 - 1.0, 1.0 - px.y / u_res.y * 2.0, 0.0, 1.0);
}`;

// A glass cube with rounded edges, ray-marched. Inside it floats an abstract sculpture that lags behind the shell's spin.
const OBJ_FRAG = `#version 300 es
precision highp float;
in vec2 v_p;
uniform mat3 u_Rs, u_Ri; // world -> shell, world -> inner shape
uniform vec3 u_off, u_tone, u_c0, u_c1, u_c2, u_c3;
uniform float u_alpha;
out vec4 o;

float sdRBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float smin(float a, float b, float k){ float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float capsule(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float shellD(vec3 p){ return sdRBox(u_Rs * p, vec3(0.62), 0.22); }
float innerD(vec3 p){
  vec3 q = u_Ri * (p - u_off);
  float d = length(q) - 0.17;
  d = smin(d, capsule(q, vec3(-0.3, 0.0, 0.0), vec3(0.3, 0.0, 0.0), 0.07), 0.12);
  d = smin(d, capsule(q, vec3(0.0, -0.28, 0.1), vec3(0.0, 0.28, -0.1), 0.07), 0.12);
  d = smin(d, capsule(q, vec3(0.1, 0.05, -0.28), vec3(-0.1, -0.05, 0.28), 0.07), 0.12);
  return d;
}
vec3 nrm(vec3 p, bool inner){
  vec2 e = vec2(0.002, 0.0);
  if (inner) return normalize(vec3(innerD(p + e.xyy) - innerD(p - e.xyy), innerD(p + e.yxy) - innerD(p - e.yxy), innerD(p + e.yyx) - innerD(p - e.yyx)));
  return normalize(vec3(shellD(p + e.xyy) - shellD(p - e.xyy), shellD(p + e.yxy) - shellD(p - e.yxy), shellD(p + e.yyx) - shellD(p - e.yyx)));
}
// what the glass sees around it: the warm alabaster page gradient plus soft studio lights
vec3 env(vec3 d){
  vec3 top = mix(u_c0, u_c1, d.x * 0.5 + 0.5);
  vec3 bot = mix(u_c2, u_c3, d.x * 0.5 + 0.5);
  vec3 c = mix(bot, top, d.y * 0.5 + 0.5);
  c += 0.52 * smoothstep(0.55, 0.9, d.y) * smoothstep(0.9, 0.2, abs(d.x - 0.1));
  c += 0.42 * smoothstep(0.7, 0.93, d.x) * smoothstep(0.8, 0.2, abs(d.y));
  c += 0.24 * smoothstep(0.7, 0.95, -d.x);
  return c;
}
void main(){
  vec3 ro = vec3(0.0, 0.0, -5.5);
  vec3 rd = normalize(vec3(v_p * 1.3, 0.0) - ro);
  float t = 3.8, dm = 1e3, d = 1.0;
  for (int i = 0; i < 56; i++) {
    d = shellD(ro + rd * t);
    dm = min(dm, d);
    if (d < 0.0008 || t > 7.0) break;
    t += d;
  }
  if (d > 0.01) {
    float a = 1.0 - smoothstep(0.0, 0.018, dm);
    if (a <= 0.0) discard;
    o = vec4(vec3(0.98, 0.97, 0.95) * a * u_alpha, a * u_alpha);
    return;
  }
  vec3 p = ro + rd * t;
  vec3 n = nrm(p, false);
  float fres = 0.04 + 0.8 * pow(1.0 - max(dot(-rd, n), 0.0), 3.0);
  vec3 refl = env(reflect(rd, n));
  vec3 rdi = refract(rd, n, 1.0 / 1.5);
  vec3 q = p - n * 0.004;
  float ti = 0.0;
  bool hitInner = false;
  vec3 ex = q;
  for (int i = 0; i < 80; i++) {
    vec3 x = q + rdi * ti;
    float di = innerD(x);
    float ds = -shellD(x);
    ex = x;
    if (di < 0.002) { hitInner = true; break; }
    if (ds < 0.002) break;
    ti += min(di, ds) * 0.7;
  }
  vec3 through;
  if (hitInner) {
    vec3 ni = nrm(ex, true);
    vec3 L = normalize(vec3(0.4, 0.7, -0.6));
    float df = max(dot(ni, L), 0.0);
    float rim = pow(1.0 - max(dot(ni, -rdi), 0.0), 2.5);
    through = u_tone * (0.35 + 0.65 * df) + 0.35 * rim * env(reflect(rdi, ni)) + 0.3 * pow(max(dot(reflect(-L, ni), -rdi), 0.0), 24.0);
  } else {
    vec3 ne = nrm(ex, false);
    vec3 ro2 = refract(rdi, -ne, 1.5);
    if (dot(ro2, ro2) < 0.001) ro2 = reflect(rdi, -ne);
    through = env(ro2);
  }
  float thick = clamp(ti * 0.8, 0.0, 1.0);
  // Warm crystal optical tint aligned with alabaster/linen palette
  through *= mix(vec3(1.0), vec3(0.94, 0.92, 0.89), 0.25 + 0.35 * thick);
  vec3 col = mix(through, refl, fres);
  col += 0.85 * pow(max(dot(reflect(rd, n), normalize(vec3(-0.4, 0.8, -0.5))), 0.0), 70.0);
  col += 0.14 * pow(1.0 - max(dot(-rd, n), 0.0), 1.5);
  o = vec4(col * u_alpha, u_alpha);
}`;

// Clean razor-sharp card fragment shader (pixelation mosaic hover completely removed)
const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_ta, u_ca, u_fw, u_fh, u_r;
uniform float u_hover, u_alpha;
out vec4 o;
vec2 cover(vec2 uv){
  vec2 c = uv - 0.5;
  if (u_ta > u_ca) c.x *= u_ca / u_ta; else c.y *= u_ta / u_ca;
  return c + 0.5;
}
void main(){
  vec2 q = (v_uv - 0.5) * vec2(u_fw, u_fh);
  vec2 b = vec2(u_fw, u_fh) * 0.5 - u_r;
  vec2 dd = abs(q) - b;
  float sd = length(max(dd, 0.0)) + min(max(dd.x, dd.y), 0.0) - u_r;
  float a = 1.0 - smoothstep(-0.8, 0.8, sd);
  if (a <= 0.0) discard;
  vec2 uv = cover(v_uv);
  vec3 col = texture(u_tex, uv).rgb;
  // Crisp editorial hover: zero pixelation — just a gentle luminous highlight and subtle bottom legibility shade
  col *= 1.0 + 0.045 * u_hover * (1.0 - smoothstep(0.0, 0.72, v_uv.y));
  col *= 1.0 - 0.18 * u_hover * smoothstep(0.42, 1.0, v_uv.y);
  o = vec4(col * a * u_alpha, a * u_alpha);
}`;

const BG_VERT = `#version 300 es
in vec2 a_uv;
out vec2 v_uv;
void main(){ v_uv = a_uv; gl_Position = vec4(a_uv * 2.0 - 1.0, 0.0, 1.0); }`;

const BG_FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec3 u_c0, u_c1, u_c2, u_c3;
uniform float u_t;
uniform vec2 u_res;
out vec4 o;
void main(){
  vec2 p = v_uv; p.x *= u_res.x / u_res.y;
  float asp = u_res.x / u_res.y;
  vec2 a = vec2(0.25 + 0.2 * sin(u_t * 0.13), 0.75 + 0.15 * cos(u_t * 0.11)) * vec2(asp, 1.0);
  vec2 b = vec2(0.80 + 0.15 * cos(u_t * 0.09), 0.80 + 0.15 * sin(u_t * 0.14)) * vec2(asp, 1.0);
  vec2 c = vec2(0.20 + 0.15 * sin(u_t * 0.10 + 2.0), 0.15 + 0.15 * cos(u_t * 0.12)) * vec2(asp, 1.0);
  vec2 d = vec2(0.75 + 0.2 * cos(u_t * 0.12 + 1.0), 0.20 + 0.15 * sin(u_t * 0.10)) * vec2(asp, 1.0);
  float wa = 1.0 / pow(0.02 + dot(p - a, p - a), 1.3);
  float wb = 1.0 / pow(0.02 + dot(p - b, p - b), 1.3);
  float wc = 1.0 / pow(0.02 + dot(p - c, p - c), 1.3);
  float wd = 1.0 / pow(0.02 + dot(p - d, p - d), 1.3);
  vec3 col = (u_c0 * wa + u_c1 * wb + u_c2 * wc + u_c3 * wd) / (wa + wb + wc + wd);
  // Subtle luminous royal-blue studio lighting halo breathing behind the arc
  vec2 center = vec2(0.5 * asp, 0.56);
  float halo = exp(-dot(p - center, p - center) * 2.1);
  col = mix(col, vec3(0.76, 0.85, 0.97), halo * 0.24);
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (g - 0.5) / 160.0;
  o = vec4(col, 1.0);
}`;

// Left & Right Edge Sculptural Optical Glass Refraction Pass
// Smoothly refracts and subtly diffuses posters passing through the far left and right edges
// using the glass cube's IOR 1.5 optics + chromatic dispersion — with ZERO harsh white vertical seam.
const EDGE_GLASS_FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_scene;
uniform vec2 u_res;
uniform vec3 u_c0, u_c1, u_c2, u_c3;
uniform float u_grid, u_t;
out vec4 o;

vec3 env(vec3 d){
  vec3 top = mix(u_c0, u_c1, d.x * 0.5 + 0.5);
  vec3 bot = mix(u_c2, u_c3, d.x * 0.5 + 0.5);
  vec3 c = mix(bot, top, d.y * 0.5 + 0.5);
  c += 0.22 * smoothstep(0.55, 0.92, d.y);
  c += 0.16 * smoothstep(0.65, 0.95, abs(d.x));
  return c;
}

vec3 sampleGlassBlur(vec2 uv, float spread){
  vec2 px = spread / u_res;
  vec3 c = texture(u_scene, clamp(uv, 0.002, 0.998)).rgb * 0.30;
  c += texture(u_scene, clamp(uv + vec2( px.x,  px.y), 0.002, 0.998)).rgb * 0.14;
  c += texture(u_scene, clamp(uv + vec2(-px.x,  px.y), 0.002, 0.998)).rgb * 0.14;
  c += texture(u_scene, clamp(uv + vec2( px.x, -px.y), 0.002, 0.998)).rgb * 0.14;
  c += texture(u_scene, clamp(uv + vec2(-px.x, -px.y), 0.002, 0.998)).rgb * 0.14;
  c += texture(u_scene, clamp(uv + vec2( px.x * 1.6, 0.0), 0.002, 0.998)).rgb * 0.07;
  c += texture(u_scene, clamp(uv + vec2(-px.x * 1.6, 0.0), 0.002, 0.998)).rgb * 0.07;
  return c;
}

void main(){
  vec3 base = texture(u_scene, v_uv).rgb;

  // Responsive glass lens zone hugging only the far left & right edges
  float edgeW = clamp(165.0 / max(u_res.x, 1.0), 0.08, 0.145) * mix(1.0, 0.45, u_grid);

  float distL = v_uv.x;
  float distR = 1.0 - v_uv.x;
  float distEdge = min(distL, distR);
  float sideSign = distL < distR ? 1.0 : -1.0;

  if (distEdge >= edgeW) {
    o = vec4(base, 1.0);
    return;
  }

  // Smooth C2 ease from 0.0 (inner crystal transition) -> 1.0 (outer edge of viewport)
  // Completely eliminates any hard cutoff line or glowing white vertical bar
  float t = smoothstep(edgeW, 0.0, distEdge);
  float lensMask = t * t * (3.0 - 2.0 * t);

  // Curved glass prism normal bending smoothly into the edge (like the rounded side of the glass cube)
  float curve = sin(t * 1.5707963);
  float nx = sideSign * curve * 0.68;
  float ny = (v_uv.y - 0.5) * 0.12 * lensMask + 0.025 * sin(v_uv.y * 5.0 + u_t * 0.35) * lensMask;
  float nz = sqrt(max(0.15, 1.0 - nx * nx - ny * ny));
  vec3 n = normalize(vec3(nx, ny, nz));

  vec3 rd = vec3(0.0, 0.0, -1.0);
  float ndotv = max(dot(-rd, n), 0.0);
  // Subtle optical Fresnel reflection that rises gently toward the outer viewport edge (no bright stripe)
  float fres = 0.04 + 0.46 * pow(1.0 - ndotv, 2.6);

  // Snell's law thick-glass refraction with delicate chromatic dispersion (IOR 1.47 / 1.50 / 1.53)
  vec3 rR = refract(rd, n, 1.0 / 1.47);
  vec3 rG = refract(rd, n, 1.0 / 1.50);
  vec3 rB = refract(rd, n, 1.0 / 1.53);

  float refractStrength = 0.048 * lensMask;
  vec2 uvR = v_uv + vec2(rR.x, rR.y * 0.5) * refractStrength;
  vec2 uvG = v_uv + vec2(rG.x, rG.y * 0.5) * refractStrength;
  vec2 uvB = v_uv + vec2(rB.x, rB.y * 0.5) * refractStrength;

  // Optical glass softness increases smoothly toward the outer edge
  float blurPx = 4.6 * lensMask;
  float colR = sampleGlassBlur(uvR, blurPx).r;
  float colG = sampleGlassBlur(uvG, blurPx).g;
  float colB = sampleGlassBlur(uvB, blurPx).b;
  vec3 through = vec3(colR, colG, colB);

  // Cool sapphire-blue crystal glass tint & subtle environment reflection along left & right edges
  through *= mix(vec3(1.0), vec3(0.84, 0.90, 0.99), 0.44 * lensMask);
  vec3 refl = env(reflect(rd, n));
  vec3 blueCrystal = vec3(0.14, 0.34, 0.72);
  vec3 glassCol = mix(through, refl, fres * 0.44 * lensMask);
  glassCol = mix(glassCol, mix(glassCol, blueCrystal, 0.30), lensMask * (0.34 + 0.54 * fres));

  // Soft, diffused glossy cool-blue glass sheen (never a harsh white line)
  vec3 lightDir = normalize(vec3(-0.3 * sideSign, 0.6, 0.75));
  float spec = pow(max(dot(reflect(-lightDir, n), -rd), 0.0), 16.0);
  glassCol += vec3(0.62, 0.80, 1.0) * spec * 0.24 * lensMask;

  vec3 finalCol = mix(base, glassCol, lensMask);
  o = vec4(finalCol, 1.0);
}`;

const hex = (h: string): [number, number, number] => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mixC = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const ssf = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const S = (d: number) => 1 - 0.23 * ssf(0.8, 2.4, Math.abs(d));

export function createCarousel(host: HTMLElement, opts: CarouselOptions): Carousel {
  const { items } = opts;
  const N = items.length;
  const reduced = !!opts.reducedMotion;
  const palettes: number[][][] = items.map((it) => {
    const c = it.colors.map(hex);
    return c.length === 4 ? c : [c[0], c[1], mixC(c[1], [1, 1, 1], 0.3), mixC(c[0], [1, 1, 1], 0.2)];
  });
  const canvas = document.createElement("canvas");
  canvas.className = "tds-gac__canvas";
  host.appendChild(canvas);
  const labelLayer = document.createElement("div");
  labelLayer.className = "tds-gac__labels";
  host.appendChild(labelLayer);
  const labels = items.map((it) => {
    const el = document.createElement("span");
    el.className = "tds-gac__label";
    el.textContent = it.label;
    labelLayer.appendChild(el);
    return el;
  });

  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, depth: true, powerPreference: "high-performance" });
  if (!gl) {
    host.classList.add("is-nogl");
    return { destroy() { canvas.remove(); labelLayer.remove(); }, setView() {}, goTo() {}, step() {}, setTone() {} };
  }

  const compile = (vs: string, fs: string) => {
    const mk = (t: number, src: string) => {
      const s = gl.createShader(t)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, "a_uv");
    gl.bindAttribLocation(p, 0, "a_pos");
    gl.bindAttribLocation(p, 1, "a_nrm");
    gl.linkProgram(p);
    const loc: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (n: string) => (loc[n] ??= gl.getUniformLocation(p, n)) };
  };
  const card = compile(VERT, FRAG);
  const bg = compile(BG_VERT, BG_FRAG);
  const edgeGlass = compile(BG_VERT, EDGE_GLASS_FRAG);

  // Offscreen FBO for capturing background + poster cards so the left/right glass edge prisms refract them live
  const sceneFbo = gl.createFramebuffer()!;
  const sceneTex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, sceneTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindTexture(gl.TEXTURE_2D, null);

  let bgCols: number[][] = [];

  // 12 x 8 subdivided mesh per card for smooth edge arc curvature
  const SX = 12, SY = 8;
  const uv: number[] = [];
  for (let y = 0; y <= SY; y++) for (let x = 0; x <= SX; x++) uv.push(x / SX, y / SY);
  const idx: number[] = [];
  for (let y = 0; y < SY; y++) for (let x = 0; x < SX; x++) {
    const i = y * (SX + 1) + x;
    idx.push(i, i + 1, i + SX + 1, i + 1, i + SX + 2, i + SX + 1);
  }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // pictures -> textures (warm linen placeholder shows until each arrives; defer until near viewport to avoid burst requests)
  const tex: WebGLTexture[] = [];
  const aspect = items.map(() => 0.667);
  let destroyed = false;
  let startedTextures = false;
  const loadTimers: number[] = [];

  items.forEach(() => {
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([228, 222, 214, 255]));
    tex.push(t);
  });
  gl.bindTexture(gl.TEXTURE_2D, null);

  const startTextureLoads = () => {
    if (startedTextures || destroyed) return;
    startedTextures = true;
    items.forEach((it, i) => {
      const timer = window.setTimeout(() => {
        if (destroyed) return;
        const t = tex[i];
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (destroyed) return;
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          aspect[i] = img.naturalWidth / img.naturalHeight;
        };
        img.src = it.src;
      }, i * 110);
      loadTimers.push(timer);
    });
  };

  let io: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startTextureLoads();
          io?.disconnect();
          io = null;
        }
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(host);
  } else {
    startTextureLoads();
  }

  // ── state ──
  let W = 1, H = 1, dpr = 1;
  let pos = 0, vel = 0, speed = 0;
  let dragging = false, moved = 0, lastX = 0, lastT = 0, dragVel = 0, downIndex = -1;
  let view: CarouselView = "list";
  let target: number | null = null;
  let grid = 0;
  let gFrom = 0, gTo = 0, gT = 1;
  const par = { x: 0, y: 0 };
  let active = -1, hover = -1;
  let pointer = { x: -1, y: -1, inside: false };
  const hov = new Float32Array(N);
  const labelH: number[] = [];
  let introT = reduced ? INTRO + 2 : 0;
  let raf = 0, last = performance.now(), time = 0;
  let sizes = { w: 0, h: 0, pitch: 0, top: 0, k: 1, r: 0, rise: 0 };

  const size = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    const pw = Math.max(1, Math.round(W * dpr));
    const ph = Math.max(1, Math.round(H * dpr));
    canvas.width = pw;
    canvas.height = ph;
    gl.bindTexture(gl.TEXTURE_2D, sceneTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, pw, ph, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    const k = clamp(H / 900, 0.4, 1.3);
    const isMobile = W <= 900;
    let h = clamp(H * (isMobile ? 0.42 : 0.444), 200, 520);
    if (h * RATIO > W * 0.62) h = (W * 0.62) / RATIO;
    const w = h * RATIO;
    const top = isMobile ? Math.max(H * 0.26, 152) : Math.max(H * 0.2145, 70);
    sizes = { w, h, pitch: w + GAP * k, top, k: h / 400, r: RADIUS * k, rise: H * 0.035 };
  };

  const gridRect = (i: number) => {
    const mobile = W < 700;
    const [gx, gy] = (mobile ? GRID_MOBILE : GRID_DESKTOP)[i] ?? [i % 5, Math.floor(i / 5)];
    const cols = mobile ? 3 : 5, rows = mobile ? 6 : 5;
    const cw = mobile ? W * 0.27 : Math.min(W * 0.122, H * 0.205);
    const ch = cw * 1.08;
    const colP = mobile ? W * 0.34 : W * 0.214;
    const rowP = mobile ? H * 0.135 : H * 0.183;
    const dx = gx - (cols - 1) / 2, dy = gy - (rows - 1) / 2;
    const far = clamp(Math.hypot(dx / ((cols - 1) / 2), dy / ((rows - 1) / 2)) / 1.2, 0, 1);
    const k = 0.8 + 0.3 * far;
    return [
      W / 2 + dx * colP - par.x * W * 0.14 * k,
      H * 0.5 + dy * rowP - par.y * H * 0.13 * k,
      cw,
      ch,
    ];
  };

  // Exact match to VERT shader's tightened edge distortion (0.76..1.06 tilt/stretch, 0.80..1.04 rise)
  const listPoint = (d: number, u: number, v: number) => {
    const { w, h, pitch, top, rise } = sizes;
    const hw = W / 2;
    const sc = S(d);
    const cx = d * pitch;
    const cy = top + h * S(d) * 0.5;
    const th = -0.15 * Math.sign(cx) * ssf(0.76, 1.06, Math.abs(cx) / hw);
    const lx = (u - 0.5) * w, ly = top + v * h * sc - cy;
    let gx = cx + lx * Math.cos(th) - ly * Math.sin(th);
    let gy = cy + lx * Math.sin(th) + ly * Math.cos(th);
    const ux = Math.abs(gx) / hw;
    const e = ssf(0.76, 1.06, ux);
    gx += Math.sign(gx) * 0.08 * hw * e * e;
    const re = ssf(0.80, 1.04, ux);
    gy -= rise * re * re;
    return [hw + gx, gy];
  };
  const point = (i: number, d: number, u: number, v: number) => {
    const l = listPoint(d, u, v);
    if (grid <= 0) return l;
    const g = gridRect(i);
    return [l[0] + (g[0] + (u - 0.5) * g[2] - l[0]) * grid, l[1] + (g[1] + (v - 0.5) * g[3] - l[1]) * grid];
  };

  const maxPos = Math.max(0, N - 1);
  // Bounded linear arc offsets (no infinite wrap-around loop)
  const offsets = (i: number) => {
    const d = i - pos;
    return Math.abs(d) < VISIBLE ? [d] : [];
  };

  const inQuad = (px: number, py: number, i: number, d: number) => {
    const P = [point(i, d, 0, 0), point(i, d, 1, 0), point(i, d, 1, 1), point(i, d, 0, 1)];
    let sign = 0;
    for (let a = 0; a < 4; a++) {
      const p1 = P[a], p2 = P[(a + 1) % 4];
      const cr = (p2[0] - p1[0]) * (py - p1[1]) - (p2[1] - p1[1]) * (px - p1[0]);
      if (cr !== 0) {
        if (sign === 0) sign = Math.sign(cr);
        else if (Math.sign(cr) !== sign) return false;
      }
    }
    return true;
  };
  const hit = (px: number, py: number) => {
    let best = -1, bestD = Infinity;
    for (let i = 0; i < N; i++)
      for (const d of offsets(i)) if (Math.abs(d) < bestD && inQuad(px, py, i, d)) { best = i; bestD = Math.abs(d); }
    return best;
  };

  // ── drawing ──
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const rawDt = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.05, rawDt);
    last = now;
    time += dt;
    introT += Math.min(0.25, rawDt);

    // Bounded motion (clamped 0..maxPos with soft edge bounce-back, no infinite loop)
    if (!dragging && target !== null) {
      target = clamp(target, 0, maxPos);
      pos += (target - pos) * (1 - Math.exp(-7 * dt));
      vel = 0;
      if (Math.abs(target - pos) < 0.002) { pos = target; target = null; }
    } else if (!dragging) {
      const wSnap = 1 - clamp((Math.abs(vel) - 0.3) / 0.9, 0, 1);
      pos += vel * dt;
      vel *= Math.exp(-FRICTION * dt);
      if (pos < 0) {
        vel *= Math.exp(-12 * dt);
        pos += (0 - pos) * (1 - Math.exp(-14 * dt));
        if (pos < -0.24) { pos = -0.24; vel = 0; }
      } else if (pos > maxPos) {
        vel *= Math.exp(-12 * dt);
        pos += (maxPos - pos) * (1 - Math.exp(-14 * dt));
        if (pos > maxPos + 0.24) { pos = maxPos + 0.24; vel = 0; }
      } else {
        const snapTo = clamp(Math.round(pos + vel * 0.15), 0, maxPos);
        pos += (snapTo - pos) * (1 - Math.exp(-SNAP * dt)) * wSnap;
      }
      if (Math.abs(vel) < 0.002) vel = 0;
    }
    if (dragging) dragVel *= Math.exp(-6 * dt);
    speed += ((dragging ? dragVel : vel) - speed) * (1 - Math.exp(-14 * dt));

    const gTarget = view === "grid" ? 1 : 0;
    if (gTarget !== gTo) { gFrom = grid; gTo = gTarget; gT = 0; }
    gT = Math.min(1, gT + dt / (reduced ? 0.01 : GRID_TIME));
    grid = gFrom + (gTo - gFrom) * (1 - (1 - gT) ** 5);
    const pt = pointer.inside && !reduced ? { x: (pointer.x / W) * 2 - 1, y: (pointer.y / H) * 2 - 1 } : { x: 0, y: 0 };
    par.x += (pt.x - par.x) * (1 - Math.exp(-5 * dt));
    par.y += (pt.y - par.y) * (1 - Math.exp(-5 * dt));

    const clampedPos = clamp(pos, 0, maxPos);
    const nowActive = clamp(Math.round(clampedPos), 0, maxPos);
    if (nowActive !== active) { active = nowActive; opts.onActive?.(active); }
    opts.onProgress?.(maxPos > 0 ? clampedPos / maxPos : 0);

    const h = pointer.inside && !dragging && Math.abs(vel) < 2 ? hit(pointer.x, pointer.y) : -1;
    if (h !== hover) { hover = h; opts.onHover?.(h < 0 ? null : h); }
    for (let i = 0; i < N; i++) hov[i] += ((i === hover ? 1 : 0) - hov[i]) * (1 - Math.exp(-(i === hover ? 6 : 9) * dt));

    // PASS 1: Render drifting blue-luminous alabaster gradient + poster cards into offscreen sceneFbo
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.BLEND);
    const f = Math.floor(clampedPos), t = clampedPos - f;
    const A = palettes[f], B = palettes[Math.min(maxPos, f + 1)];
    const ease = t * t * (3 - 2 * t);
    bgCols = A.map((c, q) => mixC(c, B[q], ease));
    const [c0, c1, c2, c3] = bgCols;
    gl.useProgram(bg.p);
    gl.bindVertexArray(quadVao);
    gl.uniform3fv(bg.u("u_c0"), c0); gl.uniform3fv(bg.u("u_c1"), c1);
    gl.uniform3fv(bg.u("u_c2"), c2); gl.uniform3fv(bg.u("u_c3"), c3);
    gl.uniform1f(bg.u("u_t"), reduced ? 0 : time);
    gl.uniform2f(bg.u("u_res"), W, H);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // cards, far to near
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(card.p);
    gl.bindVertexArray(vao);
    const { w, h: ch, pitch, top, k, r } = sizes;
    gl.uniform2f(card.u("u_res"), W, H);
    gl.uniform1f(card.u("u_w"), w); gl.uniform1f(card.u("u_h"), ch);
    gl.uniform1f(card.u("u_pitch"), pitch); gl.uniform1f(card.u("u_top"), top);
    gl.uniform1f(card.u("u_rise"), sizes.rise); gl.uniform1f(card.u("u_r"), r);
    gl.uniform1f(card.u("u_grid"), grid);
    const order: { i: number; d: number }[] = [];
    for (let i = 0; i < N; i++) for (const d of offsets(i)) order.push({ i, d });
    order.sort((p, q) => Math.abs(q.d) - Math.abs(p.d));
    const show = new Array<boolean>(N).fill(false);
    for (const { i, d } of order) {
      const delay = Math.min(Math.abs(d), 4) * 0.06 + (i === active ? 0 : 0.03);
      const p = easeInOutQuart(clamp((introT - delay) / 0.75, 0, 1));
      const g = gridRect(i);
      gl.uniform1f(card.u("u_d"), d);
      gl.uniform1f(card.u("u_scale"), 0.72 + 0.28 * p);
      gl.uniform1f(card.u("u_alpha"), p);
      gl.uniform4f(card.u("u_gridRect"), g[0], g[1], g[2], g[3]);
      const gnx = (g[0] - W / 2) / (W / 2), gny = (g[1] - H / 2) / (H / 2);
      const edgeBend = ssf(0.5, 1.05, Math.hypot(gnx, gny * 0.8)) * 96 * (W / 1440);
      const gl2 = Math.hypot(gnx, gny) || 1;
      gl.uniform2f(card.u("u_warp"), (gnx / gl2) * edgeBend, (gny / gl2) * edgeBend);
      gl.uniform1f(card.u("u_ta"), aspect[i]);
      gl.uniform1f(card.u("u_hover"), hov[i]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[i]);
      gl.uniform1i(card.u("u_tex"), 0);
      const fw = w + (g[2] - w) * grid, fh = ch + (g[3] - ch) * grid;
      gl.uniform1f(card.u("u_fw"), fw);
      gl.uniform1f(card.u("u_fh"), fh);
      gl.uniform1f(card.u("u_ca"), fw / fh);
      // Edge distortion & chromatic outline kept tightly at the extreme left/right borders (> 0.72)
      const edgeCard = Math.abs(d * pitch) / (W / 2);
      const live = (1 - grid) * Math.min(Math.abs(speed) / 6, 1);
      const mag = (1.6 + 7.5 * live) * k * (1 - grid);
      gl.uniform1f(card.u("u_bend"), clamp(speed, -10, 10) * 1.8 * k * (1 - grid));
      gl.uniform1f(card.u("u_mag"), mag);
      if (edgeCard > 0.72 && mag > 0.3) {
        const passes: [boolean, boolean, boolean, number][] = [[true, false, false, 1], [false, true, false, 0], [false, false, true, -1]];
        for (const [r2, g2, b2, m] of passes) {
          gl.colorMask(r2, g2, b2, false);
          gl.uniform1f(card.u("u_chan"), m);
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
        }
        gl.colorMask(true, true, true, true);
      } else {
        gl.uniform1f(card.u("u_chan"), 0);
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      }
      show[i] = true;
      // Label fades in ONLY when the card approaches the center (invisible on scrolling side abayas)
      const el = labels[i];
      el.style.textShadow = "none";
      if (grid < 0.5) {
        const c = point(i, d, 0, 0);
        const c2 = point(i, d, 1, 0);
        const ang = Math.atan2(c2[1] - c[1], c2[0] - c[0]);
        const centerFade = 1 - ssf(0.06, 0.34, Math.abs(d));
        el.style.transformOrigin = "0 100%";
        el.style.maxWidth = `${Math.max(40, w)}px`;
        el.style.opacity = String((p * (1 - grid * 2) * centerFade).toFixed(3));
        el.style.transform = `translate3d(${c[0]}px, ${c[1] - 8}px, 0) translateY(-100%) rotate(${ang}rad)`;
      } else {
        const lh = (labelH[i] ||= el.offsetHeight || 14);
        const flip = g[0] > W * 0.78;
        const bx = flip ? g[0] - g[2] / 2 - 8 - lh : g[0] + g[2] / 2 + 8;
        el.style.transformOrigin = "0 0";
        el.style.maxWidth = `${Math.max(40, g[3])}px`;
        el.style.opacity = String(p * (grid * 2 - 1));
        el.style.transform = `translate3d(${bx}px, ${g[1] + g[3] / 2}px, 0) rotate(-90deg)`;
      }
      el.style.pointerEvents = "none";
    }
    labels.forEach((el, i) => { if (!show[i]) el.style.opacity = "0"; });

    // PASS 2: Composite offscreen scene to screen WITH the thick beveled Glass Prism Bars along the left & right edges
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.BLEND);
    gl.useProgram(edgeGlass.p);
    gl.bindVertexArray(quadVao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, sceneTex);
    gl.uniform1i(edgeGlass.u("u_scene"), 0);
    gl.uniform2f(edgeGlass.u("u_res"), W, H);
    gl.uniform3fv(edgeGlass.u("u_c0"), c0); gl.uniform3fv(edgeGlass.u("u_c1"), c1);
    gl.uniform3fv(edgeGlass.u("u_c2"), c2); gl.uniform3fv(edgeGlass.u("u_c3"), c3);
    gl.uniform1f(edgeGlass.u("u_grid"), grid);
    gl.uniform1f(edgeGlass.u("u_t"), reduced ? 0 : time);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  // ── input ──
  const rect = () => canvas.getBoundingClientRect();
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const r = rect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top, inside: true };
    dragging = true; target = null; moved = 0; lastX = e.clientX; lastT = performance.now(); dragVel = 0; vel = 0;
    downIndex = hit(pointer.x, pointer.y);
    host.setPointerCapture(e.pointerId);
    host.classList.add("is-dragging");
  };
  const onMove = (e: PointerEvent) => {
    const r = rect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top, inside: true };
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const now = performance.now();
    moved += Math.abs(dx);
    if (view === "list" && moved > 6) {
      let stepDelta = -dx / sizes.pitch;
      // Soft edge resistance past the first or last card (no infinite loop)
      if ((pos <= 0 && stepDelta < 0) || (pos >= maxPos && stepDelta > 0)) {
        stepDelta *= 0.22;
      }
      pos = clamp(pos + stepDelta, -0.26, maxPos + 0.26);
      const inst = stepDelta / Math.max((now - lastT) / 1000, 0.008);
      dragVel += (inst - dragVel) * 0.35;
    }
    lastX = e.clientX; lastT = now;
  };
  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove("is-dragging");
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
    if (moved <= 6) {
      const i = downIndex;
      if (i < 0) return;
      const isCentre = i === clamp(Math.round(pos), 0, maxPos);
      if (view === "grid") { setView("list"); opts.onView?.("list"); target = clamp(i, 0, maxPos); }
      else if (isCentre) opts.onOpen?.(i);
      else target = clamp(i, 0, maxPos);
    } else {
      vel = clamp(performance.now() - lastT > 90 ? 0 : dragVel, -14, 14);
      if ((pos <= 0 && vel < 0) || (pos >= maxPos && vel > 0)) vel = 0;
    }
  };
  const onLeave = () => { pointer.inside = false; };
  // Use horizontal wheel / trackpad swipe or Shift+wheel to glide carousel while preserving vertical page scroll
  const onWheel = (e: WheelEvent) => {
    if (view !== "list") return;
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    if (!isHorizontal) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if ((pos <= 0.01 && d < 0) || (pos >= maxPos - 0.01 && d > 0)) return;
    e.preventDefault();
    target = null;
    vel = clamp(vel + d * 0.012, -12, 12);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Enter" && active >= 0) opts.onOpen?.(active);
    else return;
    e.preventDefault();
  };
  function step(by: number) { target = clamp(Math.round(pos) + by, 0, maxPos); }
  function setView(v: CarouselView) { view = v; if (v === "grid") { vel = 0; target = null; } }

  host.addEventListener("pointerdown", onDown);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerup", onUp);
  host.addEventListener("pointercancel", onUp);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("wheel", onWheel, { passive: false });
  host.addEventListener("keydown", onKey);
  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();
  raf = requestAnimationFrame(frame);

  return {
    destroy() {
      destroyed = true;
      io?.disconnect();
      io = null;
      loadTimers.forEach((id) => window.clearTimeout(id));
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("wheel", onWheel);
      host.removeEventListener("keydown", onKey);
      tex.forEach((t) => gl.deleteTexture(t));
      gl.deleteTexture(sceneTex);
      gl.deleteFramebuffer(sceneFbo);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      labelLayer.remove();
    },
    setView,
    setTone() {},
    goTo(i) { target = clamp(i, 0, maxPos); },
    step,
  };
}
