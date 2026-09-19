import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

const careerStages = [
  { id: "rsb", label: "RSB", focus: ["Azure", "Cloud"], position: [-1.65, -1.15, 0], size: 0.065 },
  { id: "ducat", label: "DUCAT", focus: ["React", "Frontend"], position: [-0.65, -0.35, 0.1], size: 0.075 },
  { id: "aam", label: "AAM", focus: ["Java", "Spring Boot"], position: [0.55, 0.45, 0], size: 0.085 },
  { id: "aisero", label: "AISERO", focus: ["MuleSoft", "APIs"], position: [1.7, 1.2, 0.1], size: 0.125, current: true },
];

function CareerScene({ activeStage, reducedMotion }) {
  const groupRef = useRef();
  const pulseRef = useRef();
  const stages = useMemo(() => careerStages, []);
  const path = useMemo(() => stages.map(stage => stage.position), [stages]);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || !pulseRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.16) * 0.04;
      const progress = (clock.getElapsedTime() * 0.055) % 1;
      const segment = Math.min(Math.floor(progress * (path.length - 1)), path.length - 2);
      const localProgress = progress * (path.length - 1) - segment;
      const start = path[segment];
      const end = path[segment + 1];
      pulseRef.current.position.set(
        start[0] + (end[0] - start[0]) * localProgress,
        start[1] + (end[1] - start[1]) * localProgress,
        start[2] + (end[2] - start[2]) * localProgress,
      );
    }
    pulseRef.current.visible = !reducedMotion;
    pulseRef.current.rotation.z += delta * 0.1;
  });

  return (
    <group ref={groupRef}>
      <Line points={path} color="#6c5ce7" transparent opacity={0.32} lineWidth={0.7} />
      {stages.map(stage => {
        const active = stage.id === activeStage;
        return (
          <group key={stage.id} position={stage.position} scale={active ? 1.12 : 1}>
            <mesh>
              <sphereGeometry args={[stage.size, stage.current ? 16 : 10, stage.current ? 16 : 10]} />
              <meshBasicMaterial color={active || stage.current ? "#c3bcff" : "#8a7cf0"} transparent opacity={active || stage.current ? 1 : 0.62} />
            </mesh>
            {stage.current && <mesh scale={1.9}><sphereGeometry args={[stage.size, 14, 14]} /><meshBasicMaterial color="#6c5ce7" transparent opacity={0.12} /></mesh>}
            <Text position={[0.1, 0.15, 0]} fontSize={0.075} color={active || stage.current ? "#ede9fe" : "#706a8d"} anchorX="left" anchorY="middle" letterSpacing={0.08}>{stage.label}</Text>
            <Text position={[0.1, -0.12, 0]} fontSize={0.058} color="#706a8d" anchorX="left" anchorY="middle">{stage.focus.join(" / ")}</Text>
          </group>
        );
      })}
      <mesh ref={pulseRef} position={path[0]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshBasicMaterial color="#ede9fe" />
      </mesh>
    </group>
  );
}

function CareerConstellation({ activeStage = "aisero" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-[320px] w-full sm:h-[360px]" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 5.6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <CareerScene activeStage={activeStage} reducedMotion={reducedMotion} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={0.1} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
        foundation / development / backend / integration
      </div>
    </div>
  );
}

export default CareerConstellation;
