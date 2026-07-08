import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import MorphParticles from "./MorphParticles";
import NebulaBackground from "./NebulaBackground";
import Starfield from "./Starfield";

function CameraRig({ scrollProgress, mouseRef }) {
  useFrame((state) => {
    const p = scrollProgress.current;
    // orbit around the morphing core as you scroll through acts
    const angle = p * Math.PI * 1.5;
    const radius = 9 - p * 2;
    const tx = Math.sin(angle) * radius + mouseRef.current.x * 1.2;
    const tz = Math.cos(angle) * radius;
    const ty = Math.sin(p * Math.PI) * 2.5 - mouseRef.current.y * 0.8;

    state.camera.position.x += (tx - state.camera.position.x) * 0.045;
    state.camera.position.y += (ty - state.camera.position.y) * 0.045;
    state.camera.position.z += (tz - state.camera.position.z) * 0.045;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ scrollProgress, mouseRef, burstRef }) {
  return (
    <div className="scene-canvas">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color("#04050c"), 1)}
      >
        <Suspense fallback={null}>
          <NebulaBackground scrollProgress={scrollProgress} />
          <Starfield mouseRef={mouseRef} />
          <MorphParticles
            scrollProgress={scrollProgress}
            mouseRef={mouseRef}
            burstRef={burstRef}
          />
          <CameraRig scrollProgress={scrollProgress} mouseRef={mouseRef} />

          <EffectComposer>
            <Bloom intensity={1.1} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
            <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.0009, 0.0009]} />
            <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
            <Vignette eskil={false} offset={0.2} darkness={0.9} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
