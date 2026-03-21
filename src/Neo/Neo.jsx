import { Canvas } from "@react-three/fiber";
import React, { useMemo } from "react";
import ParticleSphere from "./NeoParticle";
import { OrbitControls } from "@react-three/drei";

export default function Neo({ color }) {
  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 768px)").matches;
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: isMobile ? 58 : 50 }}
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ height: "100%", width: "100%" }}
    >
      <ambientLight intensity={0.5} />
      <ParticleSphere color={color} isMobile={isMobile} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={isMobile}
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
