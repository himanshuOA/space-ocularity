import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { morphVertex, morphFragment } from "../shaders/morph";

const COUNT = 12000;

function buildShapes() {
  const sphere = new Float32Array(COUNT * 3);
  const cube = new Float32Array(COUNT * 3);
  const helix = new Float32Array(COUNT * 3);
  const galaxy = new Float32Array(COUNT * 3);
  const scale = new Float32Array(COUNT);
  const rand = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3;
    // --- sphere (fibonacci) ---
    const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 2.2;
    sphere[i3] = r * Math.sin(phi) * Math.cos(theta);
    sphere[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    sphere[i3 + 2] = r * Math.cos(phi);

    // --- cube (shell) ---
    const s = 3.4;
    const face = Math.floor(Math.random() * 6);
    const u = (Math.random() - 0.5) * s;
    const v = (Math.random() - 0.5) * s;
    const h = s / 2;
    if (face === 0) { cube[i3] = h; cube[i3+1] = u; cube[i3+2] = v; }
    else if (face === 1) { cube[i3] = -h; cube[i3+1] = u; cube[i3+2] = v; }
    else if (face === 2) { cube[i3] = u; cube[i3+1] = h; cube[i3+2] = v; }
    else if (face === 3) { cube[i3] = u; cube[i3+1] = -h; cube[i3+2] = v; }
    else if (face === 4) { cube[i3] = u; cube[i3+1] = v; cube[i3+2] = h; }
    else { cube[i3] = u; cube[i3+1] = v; cube[i3+2] = -h; }

    // --- double helix (DNA) ---
    const tp = (i / COUNT) * Math.PI * 12;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const hr = 1.2;
    helix[i3] = Math.cos(tp + strand) * hr;
    helix[i3 + 1] = (i / COUNT) * 8 - 4;
    helix[i3 + 2] = Math.sin(tp + strand) * hr;

    // --- galaxy (spiral) ---
    const arm = i % 3;
    const gr = Math.pow(Math.random(), 0.6) * 4.2;
    const spin = gr * 0.8 + (arm * Math.PI * 2) / 3;
    const spread = (Math.random() - 0.5) * 0.6 * gr * 0.3;
    galaxy[i3] = Math.cos(spin) * gr + spread;
    galaxy[i3 + 1] = (Math.random() - 0.5) * 0.6;
    galaxy[i3 + 2] = Math.sin(spin) * gr + spread;

    scale[i] = 6 + Math.random() * 10;
    rand[i] = Math.random();
  }
  return { sphere, cube, helix, galaxy, scale, rand };
}

export default function MorphParticles({ scrollProgress, mouseRef, burstRef }) {
  const mat = useRef();
  const pts = useRef();
  const { size } = useThree();

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const { sphere, cube, helix, galaxy, scale, rand } = buildShapes();
    g.setAttribute("position", new THREE.BufferAttribute(sphere.slice(), 3));
    g.setAttribute("aSphere", new THREE.BufferAttribute(sphere, 3));
    g.setAttribute("aCube", new THREE.BufferAttribute(cube, 3));
    g.setAttribute("aHelix", new THREE.BufferAttribute(helix, 3));
    g.setAttribute("aGalaxy", new THREE.BufferAttribute(galaxy, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    return g;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: 22 },
      uMouse: { value: new THREE.Vector3(999, 999, 999) },
      uMouseStrength: { value: 0 },
      uBurst: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;

    // scroll drives morph 0..3 across the whole page
    const target = scrollProgress.current * 3;
    u.uMorph.value += (target - u.uMorph.value) * 0.06;

    // mouse in world space (project from NDC onto z=0 plane-ish)
    const mx = mouseRef.current.x * 4.5;
    const my = mouseRef.current.y * 4.5;
    u.uMouse.value.set(mx, my, 0);
    // strength eases toward active while moving
    const targetStrength = mouseRef.current.active ? 0.5 : 0;
    u.uMouseStrength.value += (targetStrength - u.uMouseStrength.value) * 0.08;

    // burst envelope decays
    burstRef.current *= 0.92;
    u.uBurst.value = burstRef.current;

    // slow auto-rotate
    if (pts.current) {
      pts.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <points ref={pts} geometry={geo}>
      <shaderMaterial
        ref={mat}
        vertexShader={morphVertex}
        fragmentShader={morphFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
