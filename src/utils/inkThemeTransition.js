const MASK_W = 480;

const VS = `#version 300 es
in vec2 p;
void main() {
  gl_Position = vec4(p, 0., 1.);
}`;

const FS = `#version 300 es
precision highp float;
uniform vec2  uRes;
uniform vec2  uOrigin;
uniform float uAspect;
uniform float uProg;
uniform float uTend;
uniform float uScale;
uniform float uSoft;
uniform float uTime;
uniform float uMaxD;
out vec4 o;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1., 0.)), f.x),
    mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float a = .5, s = 0.;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = p * 2.03 + 17.7;
    a *= .5;
  }
  return s;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1. - uv.y;
  vec2 p = (uv - uOrigin) * vec2(uAspect, 1.);
  float d = length(p);

  vec2 q = p * uScale * 1.4;
  vec2 w = vec2(
    fbm(q + vec2(0., uTime * .6)),
    fbm(q + vec2(5.2, 1.3) - uTime * .45)
  );
  float n = fbm(q + 2.2 * w);
  float ridge = 1. - abs(2. * n - 1.);
  float disp = (n - .5) * .9 + (ridge - .5) * .7;
  float fine = (noise(q * 5. + uTime) - .5);

  float amp = uTend * .13;
  float ramp = smoothstep(0., .12, uProg);
  float f = d + amp * disp * ramp + .018 * fine * ramp * min(uTend, 1.5);

  float reach = uProg * (uMaxD + amp * 1.4 + .05);
  float cov = 1. - smoothstep(reach - uSoft, reach + uSoft, f);
  o = vec4(0., 0., 0., cov);
}`;

let canvas = null;
let gl = null;
let prog = null;
let uni = {};
let maskStyle = null;
let initialized = false;
let busy = false;

function initInkShader() {
  if (initialized) return Boolean(gl && prog);
  initialized = true;

  if (typeof document === 'undefined') return false;
  canvas = document.createElement('canvas');
  gl = canvas.getContext('webgl2', {
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
    alpha: true,
  });

  if (!gl) return false;

  const compile = (type, src) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  };

  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    for (const name of [
      'uRes',
      'uOrigin',
      'uAspect',
      'uProg',
      'uTend',
      'uScale',
      'uSoft',
      'uTime',
      'uMaxD',
    ]) {
      uni[name] = gl.getUniformLocation(prog, name);
    }

    maskStyle = document.createElement('style');
    document.head.appendChild(maskStyle);
    return true;
  } catch {
    prog = null;
    return false;
  }
}

function renderMask(progress, originPx, time) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = MASK_W;
  const h = Math.max(2, Math.round((MASK_W * vh) / vw));

  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }

  gl.viewport(0, 0, w, h);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  const ox = originPx.x / vw;
  const oy = originPx.y / vh;
  const aspect = vw / vh;
  const far = Math.hypot(
    Math.max(ox, 1 - ox) * aspect,
    Math.max(oy, 1 - oy)
  );

  gl.uniform2f(uni.uRes, w, h);
  gl.uniform2f(uni.uOrigin, ox, oy);
  gl.uniform1f(uni.uAspect, aspect);
  gl.uniform1f(uni.uProg, progress);
  gl.uniform1f(uni.uTend, 2.5);
  gl.uniform1f(uni.uScale, 2.5);
  gl.uniform1f(uni.uSoft, 1.4 / vh);
  gl.uniform1f(uni.uTime, time);
  gl.uniform1f(uni.uMaxD, far);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  return canvas.toDataURL('image/png');
}

async function applyMask(progress, originPx, time) {
  const url = renderMask(progress, originPx, time);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch {
    // ignore decode errors
  }

  if (maskStyle) {
    maskStyle.textContent =
      `::view-transition-new(root){-webkit-mask-image:url(${url});mask-image:url(${url});` +
      `-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;}`;
  }
}

const ease = (t) =>
  (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * 0.35 +
  t * 0.65;

export async function runInkThemeTransition(origin, applyTheme) {
  if (busy) return;

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canInk =
    !reducedMotion &&
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    initInkShader();

  if (!canInk) {
    applyTheme();
    return;
  }

  busy = true;
  try {
    await applyMask(0, origin, 0);

    const vt = document.startViewTransition(() => {
      applyTheme();
    });

    await vt.ready;

    const dur = 1400;
    const root = document.documentElement;
    const keepAlive = root.animate(
      { opacity: [1, 1] },
      { duration: dur + 500, pseudoElement: '::view-transition-new(root)' }
    );

    const t0 = performance.now();
    let drift = 0;
    let last = t0;

    await new Promise((resolve) => {
      const frame = async (now) => {
        drift += ((now - last) / 1000) * 1.0;
        last = now;
        const t = Math.min(1, (now - t0) / dur);
        await applyMask(ease(t), origin, drift);
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          resolve();
        }
      };
      requestAnimationFrame(frame);
    });

    if (maskStyle) maskStyle.textContent = '';
    keepAlive.finish();
    await vt.finished;
  } catch {
    if (maskStyle) maskStyle.textContent = '';
    applyTheme();
  } finally {
    busy = false;
  }
}
