import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

const stages = [
  { label: "FRONTEND", context: "React", position: [-1.8, 1.35, 0], size: 0.07 },
  { label: "BACKEND", context: "Java", position: [-0.7, 0.45, 0.1], size: 0.08 },
  { label: "CLOUD", context: "Azure", position: [0.55, -0.45, 0], size: 0.09 },
  { label: "INTEGRATION", context: "MuleSoft", position: [1.75, -1.25, 0.1], size: 0.13, current: true },
];

function JourneyScene({ reducedMotion }) {
  const pulseRef = useRef();
  const groupRef = useRef();
  const path = useMemo(() => stages.map(stage => stage.position), []);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || !pulseRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.18) * 0.045;
      const progress = (clock.getElapsedTime() * 0.07) % 1;
      const startIndex = Math.floor(progress * (path.length - 1));
      const segmentProgress = progress * (path.length - 1) - startIndex;
      const start = path[startIndex];
      const end = path[Math.min(startIndex + 1, path.length - 1)];
      pulseRef.current.position.set(
        start[0] + (end[0] - start[0]) * segmentProgress,
        start[1] + (end[1] - start[1]) * segmentProgress,
        start[2] + (end[2] - start[2]) * segmentProgress,
      );
      pulseRef.current.scale.setScalar(0.8 + Math.sin(clock.getElapsedTime() * 3) * 0.12);
    }
    if (reducedMotion) pulseRef.current.visible = false;
    pulseRef.current.rotation.z += delta * 0.1;
  });

  return (
    <group ref={groupRef}>
      <Line points={path} color="#6c5ce7" transparent opacity={0.38} lineWidth={0.8} />
      {stages.map(stage => (
        <group key={stage.label} position={stage.position}>
          <mesh>
            <sphereGeometry args={[stage.size, stage.current ? 16 : 10, stage.current ? 16 : 10]} />
            <meshBasicMaterial color={stage.current ? "#c3bcff" : "#8a7cf0"} />
          </mesh>
          {stage.current && (
            <mesh scale={1.9}>
              <sphereGeometry args={[stage.size, 14, 14]} />
              <meshBasicMaterial color="#6c5ce7" transparent opacity={0.12} />
            </mesh>
          )}
          <Text position={[0.1, 0.16, 0]} fontSize={0.075} color="#9d97c0" anchorX="left" anchorY="middle" letterSpacing={0.08}>
            {stage.label}
          </Text>
          <Text position={[0.1, -0.13, 0]} fontSize={0.06} color="#706a8d" anchorX="left" anchorY="middle">
            {stage.context}
          </Text>
        </group>
      ))}
      <mesh ref={pulseRef} position={path[0]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color="#ede9fe" />
      </mesh>
    </group>
  );
}

function EngineeringJourney() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-[250px] w-full sm:h-[290px]" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 5.5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <JourneyScene reducedMotion={reducedMotion} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={0.12} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
        frontend / backend / cloud / integration
      </div>
    </div>
  );
}

export default EngineeringJourney;
