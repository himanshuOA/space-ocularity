import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Animated nebula via fractal noise
const frag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uRes;

  // hash + value noise
  vec2 hash(vec2 p){
    p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)));
    return -1.0 + 2.0*fract(sin(p)*43758.5453123);
  }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(dot(hash(i+vec2(0,0)), f-vec2(0,0)),
                   dot(hash(i+vec2(1,0)), f-vec2(1,0)), u.x),
               mix(dot(hash(i+vec2(0,1)), f-vec2(0,1)),
                   dot(hash(i+vec2(1,1)), f-vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0; float a = 0.5;
    for(int i=0;i<5;i++){ v += a*noise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uRes.x/uRes.y, 1.0) * 3.0;

    float t = uTime * 0.03;
    float n = fbm(p + vec2(t, -t*0.5) + fbm(p*0.5 + t)*1.2);
    n = smoothstep(0.0, 1.0, n + 0.35);

    // scroll shifts hue between cyan/violet/amber moods
    vec3 deep   = vec3(0.02, 0.024, 0.06);
    vec3 cyan   = vec3(0.05, 0.35, 0.42);
    vec3 violet = vec3(0.30, 0.18, 0.55);
    vec3 amber  = vec3(0.45, 0.28, 0.12);

    vec3 mood = mix(cyan, violet, clamp(uScroll*1.5, 0.0, 1.0));
    mood = mix(mood, amber, clamp(uScroll*1.5 - 1.0, 0.0, 1.0));

    vec3 col = deep + mood * n * 0.55;

    // vignette
    float vig = smoothstep(1.3, 0.2, length(uv-0.5));
    col *= vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function NebulaBackground({ scrollProgress }) {
  const mat = useRef();
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
    }),
    []
  );

  useFrame((state) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    mat.current.uniforms.uScroll.value = scrollProgress.current;
    mat.current.uniforms.uRes.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
