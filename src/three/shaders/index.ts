/** GLSL shaders used across the CY3ER-CAT scenes. WebGL2 / GLSL ES 3.0 via three's ShaderMaterial. */

export const particlesVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uHeight;
  attribute float aScale;
  attribute float aSpeed;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float h = uHeight;
    p.y = mod(p.y + uTime * aSpeed + h * 0.5, h) - h * 0.5;
    p.x += sin(uTime * 0.25 + position.z * 1.7) * 0.35;
    p.z += cos(uTime * 0.2 + position.x * 1.3) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mv.z);
    vColor = aColor;
    float tw = 0.55 + 0.45 * sin(uTime * 2.2 + position.x * 12.0 + position.z * 7.0);
    vAlpha = tw * smoothstep(h * 0.5, h * 0.3, abs(p.y));
  }
`;

export const particlesFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.5, 0.0, d);
    float a = pow(core, 1.6) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * (1.0 + core), a);
  }
`;

export const ringVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ringFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uDash;
  uniform float uSpeed;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = fract(vUv.x * uDash - uTime * uSpeed);
    float dash = smoothstep(0.3, 0.36, d) * (1.0 - smoothstep(0.9, 0.96, d));
    float sweep = pow(fract(vUv.x - uTime * uSpeed * 0.12), 10.0);
    float a = (0.22 * dash + sweep * 1.6) * uOpacity;
    gl_FragColor = vec4(uColor * (1.2 + sweep * 3.0), a);
  }
`;

export const gridVert = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const gridFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vPos;
  void main() {
    vec2 coord = vPos.xz * 0.9 + vec2(0.0, uTime * 0.35);
    vec2 g = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float dist = length(vPos.xz);
    float fade = smoothstep(16.0, 1.5, dist);
    float pulse = 0.5 + 0.5 * sin(dist * 1.6 - uTime * 2.2);
    vec3 col = mix(uColorA, uColorB, smoothstep(-6.0, 6.0, vPos.x));
    float a = line * fade * (0.35 + 0.4 * pulse);
    gl_FragColor = vec4(col * 1.4, a);
  }
`;

export const holoVert = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vWorld;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const holoFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uRim;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vWorld;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.2);
    float scan = smoothstep(0.4, 1.0, sin(vWorld.y * 70.0 - uTime * 5.0) * 0.5 + 0.5);
    float band = smoothstep(0.0, 0.08, fract(vWorld.y * 0.35 - uTime * 0.25)) * (1.0 - smoothstep(0.08, 0.16, fract(vWorld.y * 0.35 - uTime * 0.25)));
    float flick = 0.92 + 0.08 * sin(uTime * 37.0);
    vec3 col = mix(uColor, uRim, fres);
    float a = (0.08 + fres * 0.95 + scan * 0.12 + band * 0.5) * flick;
    gl_FragColor = vec4(col * (1.0 + fres * 1.5 + band), a);
  }
`;

export const globeVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const globeFrag = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec2 cells = vec2(140.0, 70.0);
    vec2 id = floor(vUv * cells);
    vec2 g = fract(vUv * cells) - 0.5;
    float h = hash(id);
    float lat = abs(vUv.y - 0.5) * 2.0;
    float dotMask = step(0.42, h) * (1.0 - smoothstep(0.85, 1.0, lat));
    float dotShape = smoothstep(0.32, 0.12, length(g));
    float twinkle = 0.55 + 0.45 * sin(uTime * 1.5 + h * 40.0);
    vec2 lines = abs(fract(vUv * vec2(24.0, 12.0)) - 0.5);
    float grid = 1.0 - smoothstep(0.0, 0.02, min(lines.x, lines.y));
    float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.5);
    vec3 base = vec3(0.01, 0.02, 0.07);
    vec3 col = base
      + vec3(0.13, 0.9, 1.0) * dotShape * dotMask * twinkle * 0.9
      + vec3(0.6, 0.36, 1.0) * grid * 0.18
      + vec3(0.3, 0.5, 1.0) * fres * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const atmosphereFrag = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float i = pow(clamp(0.6 + dot(vNormal, vView), 0.0, 1.0), 4.0);
    gl_FragColor = vec4(mix(vec3(0.13, 0.9, 1.0), vec3(0.62, 0.36, 1.0), 0.45), clamp(i * 0.55, 0.0, 1.0));
  }
`;

export const arcFrag = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float t = fract(uTime * 0.35 + uOffset);
    float head = smoothstep(t - 0.28, t, vUv.x) * step(vUv.x, t);
    float a = 0.12 + head * 1.4;
    gl_FragColor = vec4(uColor * (1.0 + head * 2.5), a);
  }
`;
