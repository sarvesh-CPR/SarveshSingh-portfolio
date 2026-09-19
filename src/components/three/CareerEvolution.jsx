import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

const milestones = [
  { id: "rsb", label: "RSB SYSTEMS", position: [-2.5, -1.1, -0.35], size: 0.1, concepts: ["Azure", "Cloud"] },
  { id: "ducat", label: "DUCAT", position: [-1.05, -0.35, 0.2], size: 0.115, concepts: ["React", "Frontend"] },
  { id: "aam", label: "AAM INFOTECH", position: [0.45, 0.42, -0.12], size: 0.13, concepts: ["Java", "Spring Boot", "MySQL"] },
  { id: "aisero", label: "AISERO", position: [2.1, 1.08, 0.28], size: 0.19, concepts: ["MuleSoft", "Salesforce", "API"], current: true },
];

const particleSeeds = Array.from({ length: 72 }, (_, index) => index + 11);

function createParticles() {
  return new Float32Array(
    particleSeeds.flatMap((seed) => [
      ((seed * 37) % 100) / 100 * 6.2 - 3.1,
      ((seed * 19) % 100) / 100 * 4.7 - 2.35,
      ((seed * 29) % 100) / 100 * 2.2 - 1.1,
    ]),
  );
}

function EvolutionField({ activeStage, reducedMotion }) {
  const fieldRef = useRef();
  const atmosphereRef = useRef();
  const backgroundRef = useRef();
  const pulseRef = useRef();
  const nodeRefs = useRef({});
  const satelliteRefs = useRef([]);
  const pulseStageRef = useRef(-1);
  const { size } = useThree();
  const compact = size.width < 640;
  const points = useMemo(() => createParticles(), []);
  const midPoints = useMemo(
    () =>
      new Float32Array(
        particleSeeds.slice(0, 54).flatMap((seed) => [
          ((seed * 43) % 100) / 100 * 6.2 - 3.1,
          ((seed * 23) % 100) / 100 * 4.7 - 2.35,
          ((seed * 31) % 100) / 100 * 1.8 - 0.9,
        ]),
      ),
    [],
  );
  const nearPoints = useMemo(
    () =>
      new Float32Array(
        particleSeeds.slice(0, 28).flatMap((seed) => [
          ((seed * 17) % 100) / 100 * 5.8 - 2.9,
          ((seed * 47) % 100) / 100 * 4.3 - 2.15,
          ((seed * 13) % 100) / 100 * 1.5 - 0.75,
        ]),
      ),
    [],
  );
  const path = useMemo(() => {
    const anchors = milestones.map(({ position }) => position);
    return anchors.flatMap((anchor, index) => {
      if (index === anchors.length - 1) return [anchor];
      const next = anchors[index + 1];
      return Array.from({ length: 9 }, (_, step) => {
        const t = step / 9;
        const eased = t * t * (3 - 2 * t);
        const bow = Math.sin(Math.PI * t) * 0.16;
        return [
          anchor[0] + (next[0] - anchor[0]) * eased,
          anchor[1] + (next[1] - anchor[1]) * eased + bow,
          anchor[2] + (next[2] - anchor[2]) * eased + Math.sin(Math.PI * t) * 0.12,
        ];
      });
    });
  }, []);
  const satellites = useMemo(
    () =>
      milestones.flatMap((stage, stageIndex) =>
        stage.concepts.map((label, conceptIndex) => ({
          label,
          stageIndex,
          conceptIndex,
          parent: stage.position,
          radius: 0.3 + conceptIndex * 0.07,
          speed: 0.2 + stageIndex * 0.035 + conceptIndex * 0.025,
          yOffset: (conceptIndex - 1) * 0.12,
        })),
      ),
    [],
  );

  useFrame(({ clock, pointer }, delta) => {
    if (!fieldRef.current) return;
    const time = clock.getElapsedTime();

    if (!reducedMotion) {
      fieldRef.current.rotation.y += (pointer.x * 0.06 - fieldRef.current.rotation.y) * 0.025;
      fieldRef.current.rotation.x += (-pointer.y * 0.04 - fieldRef.current.rotation.x) * 0.025;
      if (backgroundRef.current) {
        backgroundRef.current.rotation.z += delta * 0.004;
        backgroundRef.current.rotation.y += delta * 0.002;
      }
      if (atmosphereRef.current) {
        atmosphereRef.current.position.x += (pointer.x * 0.08 - atmosphereRef.current.position.x) * 0.02;
        atmosphereRef.current.position.y += (pointer.y * 0.05 - atmosphereRef.current.position.y) * 0.02;
        atmosphereRef.current.rotation.z += delta * 0.004;
      }
    }

    satellites.forEach((satellite, index) => {
      const ref = satelliteRefs.current[index];
      if (!ref) return;
      const angle = time * satellite.speed + satellite.stageIndex * 1.7 + satellite.conceptIndex;
      ref.position.set(
        satellite.parent[0] + Math.cos(angle) * satellite.radius,
        satellite.parent[1] + satellite.yOffset + Math.sin(angle) * satellite.radius * 0.48,
        satellite.parent[2] + Math.sin(angle) * satellite.radius * 0.8,
      );
    });

    milestones.forEach((stage) => {
      const node = nodeRefs.current[stage.id];
      if (!node) return;
      const active = stage.id === activeStage;
      const target = active || stage.current ? 1.08 + Math.sin(time * 2.2) * 0.025 : 1;
      node.scale.x += (target - node.scale.x) * 0.08;
      node.scale.y += (target - node.scale.y) * 0.08;
      node.scale.z += (target - node.scale.z) * 0.08;
    });

    if (pulseRef.current && !reducedMotion) {
      const progress = (time * 0.065) % 1;
      const segmentProgress = progress * (path.length - 1);
      const segment = Math.min(Math.floor(segmentProgress), path.length - 2);
      const localProgress = segmentProgress - segment;
      const start = path[segment];
      const end = path[segment + 1];
      pulseRef.current.position.set(
        start[0] + (end[0] - start[0]) * localProgress,
        start[1] + (end[1] - start[1]) * localProgress,
        start[2] + (end[2] - start[2]) * localProgress,
      );
      pulseRef.current.scale.setScalar(0.85 + Math.sin(time * 3.2) * 0.12);

      if (segment !== pulseStageRef.current) {
        pulseStageRef.current = segment;
        const milestone = milestones[Math.min(Math.floor(segment / 9), milestones.length - 1)];
        nodeRefs.current[milestone.id]?.scale.setScalar(1.14);
      }
    }

    if (pulseRef.current) {
      pulseRef.current.visible = !reducedMotion;
      pulseRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={fieldRef}>
      <mesh ref={atmosphereRef} position={[0, 0, -1.3]} scale={[1.2, 0.88, 1]}>
        <planeGeometry args={[6.8, 4.8]} />
        <meshBasicMaterial color="#171332" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <group ref={backgroundRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={points.length / 3} array={points} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial color="#625d83" size={0.014} transparent opacity={0.18} sizeAttenuation depthWrite={false} />
        </points>
        {!compact && <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={midPoints.length / 3} array={midPoints} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial color="#8179a9" size={0.021} transparent opacity={0.25} sizeAttenuation depthWrite={false} />
        </points>}
        {!compact && <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={nearPoints.length / 3} array={nearPoints} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial color="#c2bbeb" size={0.032} transparent opacity={0.22} sizeAttenuation depthWrite={false} />
        </points>}
      </group>

      <Line points={path} color="#6c5ce7" transparent opacity={0.5} lineWidth={1.1} />
      <Line points={path.map(([x, y, z]) => [x, y, z - 0.11])} color="#9d97c0" transparent opacity={0.18} lineWidth={0.7} />
      <Line points={path.map(([x, y, z]) => [x, y, z + 0.13])} color="#4834d4" transparent opacity={0.2} lineWidth={0.6} />

      {milestones.map((stage) => {
        const active = stage.id === activeStage;
        const emphasis = active || stage.current;
        return (
          <group key={stage.id} position={stage.position} ref={(node) => { nodeRefs.current[stage.id] = node; }}>
            <mesh>
              <sphereGeometry args={[stage.size, stage.current ? 24 : 16, stage.current ? 24 : 16]} />
              <meshBasicMaterial color={emphasis ? "#d5d0ff" : "#8a7cf0"} transparent opacity={emphasis ? 1 : 0.72} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[stage.size * 1.8, 0.009, 8, 36]} />
              <meshBasicMaterial color="#6c5ce7" transparent opacity={emphasis ? 0.72 : 0.3} />
            </mesh>
            {stage.current && (
              <>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[stage.size * 2.55, 0.006, 8, 36]} />
                  <meshBasicMaterial color="#4834d4" transparent opacity={0.42} />
                </mesh>
                <mesh scale={2}>
                  <sphereGeometry args={[stage.size, 16, 16]} />
                  <meshBasicMaterial color="#6c5ce7" transparent opacity={0.09} />
                </mesh>
              </>
            )}
            <Text position={[0.14, 0.2, 0]} fontSize={stage.current ? 0.13 : 0.095} color={emphasis ? "#ede9fe" : "#9d97c0"} anchorX="left" anchorY="middle" letterSpacing={0.07}>
              {stage.label}
            </Text>
          </group>
        );
      })}

      {satellites.map((satellite, index) => (
        <group key={`${satellite.label}-${index}`} ref={(node) => { satelliteRefs.current[index] = node; }}>
          <mesh>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color="#8a7cf0" transparent opacity={0.72} />
          </mesh>
          <Text position={[0.055, 0.055, 0]} fontSize={0.064} color="#8f88ad" anchorX="left" anchorY="middle">
            {satellite.label}
          </Text>
        </group>
      ))}

      <mesh ref={pulseRef} position={path[0]}>
        <sphereGeometry args={[0.052, 12, 12]} />
        <meshBasicMaterial color="#ede9fe" />
      </mesh>
    </group>
  );
}

function CareerEvolution({ activeStage = "aisero" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-[340px] min-h-0 w-full overflow-hidden sm:h-[390px] lg:h-full lg:min-h-[430px]" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        resize={{ scroll: false, debounce: { scroll: 50, resize: 0 } }}
        fallback={<div className="h-full w-full bg-[radial-gradient(circle_at_60%_40%,rgba(108,92,231,.14),transparent_48%)]" />}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <EvolutionField activeStage={activeStage} reducedMotion={reducedMotion} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
        foundation / development / backend / integration
      </div>
    </div>
  );
}

export default CareerEvolution;
