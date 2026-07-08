// Vertex shader: morphs between 4 target positions, adds mouse ripple + click burst
export const morphVertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;        // 0..3 continuous, which shape blend
  uniform float uSize;
  uniform vec3  uMouse;        // world-space mouse
  uniform float uMouseStrength;
  uniform float uBurst;        // 0..1 click burst envelope
  uniform float uPixelRatio;

  attribute vec3 aSphere;
  attribute vec3 aCube;
  attribute vec3 aHelix;
  attribute vec3 aGalaxy;
  attribute float aScale;
  attribute float aRand;

  varying vec3 vColor;
  varying float vAlpha;

  // color palette
  vec3 cyan   = vec3(0.133, 0.878, 0.831);
  vec3 violet = vec3(0.482, 0.361, 1.0);
  vec3 amber  = vec3(1.0, 0.70, 0.278);

  vec3 pickTarget(float m) {
    // blend across the 4 shapes based on continuous morph value 0..3
    vec3 p;
    if (m < 1.0)      p = mix(aSphere, aCube,   smoothstep(0.0,1.0,m));
    else if (m < 2.0) p = mix(aCube,   aHelix,  smoothstep(0.0,1.0,m-1.0));
    else              p = mix(aHelix,  aGalaxy, smoothstep(0.0,1.0,m-2.0));
    return p;
  }

  void main() {
    vec3 pos = pickTarget(uMorph);

    // idle floating turbulence
    float t = uTime * 0.5;
    pos.x += sin(t + aRand * 6.28) * 0.05;
    pos.y += cos(t * 1.1 + aRand * 6.28) * 0.05;
    pos.z += sin(t * 0.9 + aRand * 3.14) * 0.05;

    // mouse ripple — push particles away from cursor
    float d = distance(pos, uMouse);
    float ripple = uMouseStrength * exp(-d * 1.2);
    pos += normalize(pos - uMouse + 0.0001) * ripple;

    // click burst — explode outward then settle (envelope from JS)
    pos += normalize(pos + 0.0001) * uBurst * (1.5 + aRand * 2.0);

    // color by morph phase + radial distance
    float radial = length(pos) * 0.15;
    vec3 col = mix(cyan, violet, clamp(uMorph/3.0 + radial, 0.0, 1.0));
    col = mix(col, amber, clamp(uBurst + radial*0.3, 0.0, 1.0));
    vColor = col;
    vAlpha = 0.85;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float ps = uSize * aScale * uPixelRatio * (1.0 / -mvPosition.z);
    gl_PointSize = clamp(ps, 1.5, 40.0);
  }
`;

// Fragment shader: soft round glowing points
export const morphFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, dist);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;
