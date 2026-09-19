import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

const nodes = [
  { id: "web", label: "WEB", position: [-1.95, 1.25, 0.08], group: "applications", size: 0.075 },
  { id: "mobile", label: "MOBILE", position: [-1.95, 0.35, -0.18], group: "applications", size: 0.07 },
  { id: "salesforce", label: "SALESFORCE", position: [-1.35, -0.58, 0.12], group: "applications", size: 0.08 },
  { id: "external", label: "EXTERNAL APP", position: [-0.85, 1.75, -0.25], group: "applications", size: 0.06 },
  { id: "api", label: "API", position: [-0.55, 0.62, 0.18], group: "api", size: 0.08 },
  { id: "events", label: "EVENTS", position: [0.12, 1.08, 0.02], group: "api", size: 0.06 },
  { id: "rest", label: "REST", position: [0.3, 0.15, 0.25], group: "api", size: 0.06 },
  { id: "database", label: "DATABASE", position: [1.35, -0.92, 0.06], group: "enterprise", size: 0.09 },
  { id: "erp", label: "ERP", position: [2.0, -0.12, -0.2], group: "enterprise", size: 0.07 },
  { id: "systems", label: "ENTERPRISE SYSTEMS", position: [1.62, 0.72, -0.05], group: "enterprise", size: 0.075 },
  { id: "cloud", label: "CLOUD", position: [-0.05, -1.55, -0.42], group: "cloud", size: 0.07 },
  { id: "data", label: "DATA", position: [0.8, -1.45, -0.3], group: "cloud", size: 0.06 },
];

const connections = [
  ["web", "api"], ["mobile", "api"], ["salesforce", "rest"], ["external", "events"],
  ["api", "core"], ["events", "core"], ["rest", "core"], ["core", "database"],
  ["core", "erp"], ["core", "systems"], ["core", "cloud"], ["core", "data"],
];

const particleSeeds = Array.from({ length: 42 }, (_, index) => index + 19);

function ArchitectureField({ reducedMotion }) {
  const fieldRef = useRef();
  const coreRef = useRef();
  const packetRefs = useRef([]);
  const [activeNode, setActiveNode] = useState("core");
  const { size } = useThree();
  const compact = size.width < 640;
  const points = useMemo(
    () =>
      new Float32Array(
        particleSeeds.flatMap((seed) => [
          ((seed * 41) % 100) / 100 * 5.6 - 2.8,
          ((seed * 29) % 100) / 100 * 4.3 - 2.15,
          ((seed * 17) % 100) / 100 * 1.8 - 0.9,
        ]),
      ),
    [],
  );
  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((node) => [node.id, node.position])),
    [],
  );
  const packetPaths = useMemo(
    () => [
      [nodeMap.web, nodeMap.api, [0.05, 0.48, 0.22], nodeMap.database],
      [nodeMap.salesforce, nodeMap.rest, [0.05, 0.48, 0.22], nodeMap.erp],
      [nodeMap.external, nodeMap.events, [0.05, 0.48, 0.22], nodeMap.systems],
    ],
    [nodeMap],
  );

  useFrame(({ clock, pointer }, delta) => {
    if (!fieldRef.current) return;
    const time = clock.getElapsedTime();
    if (!reducedMotion) {
      fieldRef.current.rotation.y += (pointer.x * 0.045 - fieldRef.current.rotation.y) * 0.025;
      fieldRef.current.rotation.x += (-pointer.y * 0.03 - fieldRef.current.rotation.x) * 0.025;
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.12;
        coreRef.current.rotation.x += delta * 0.05;
        coreRef.current.scale.setScalar(1 + Math.sin(time * 1.8) * 0.025);
      }
    }
    packetRefs.current.forEach((packet, packetIndex) => {
      if (!packet) return;
      if (reducedMotion) {
        packet.visible = false;
        return;
      }
      const path = packetPaths[packetIndex];
      const progress = (time * (0.045 + packetIndex * 0.008) + packetIndex * 0.3) % 1;
      const segment = Math.min(Math.floor(progress * (path.length - 1)), path.length - 2);
      const local = progress * (path.length - 1) - segment;
      const start = path[segment];
      const end = path[segment + 1];
      packet.visible = true;
      packet.position.set(
        start[0] + (end[0] - start[0]) * local,
        start[1] + (end[1] - start[1]) * local,
        start[2] + (end[2] - start[2]) * local,
      );
      packet.scale.setScalar(0.75 + Math.sin(time * 3 + packetIndex) * 0.12);
    });
  });

  const resolvePosition = (id) => (id === "core" ? [0.05, 0.48, 0.22] : nodeMap[id]);

  return (
    <group ref={fieldRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={points.length / 3} array={points} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#706a8d" size={0.018} transparent opacity={0.2} sizeAttenuation depthWrite={false} />
      </points>

      {connections.map(([from, to]) => (
        <Line
          key={`${from}-${to}`}
          points={[resolvePosition(from), resolvePosition(to)]}
          color={activeNode === from || activeNode === to || activeNode === "core" ? "#6c5ce7" : "#706a8d"}
          transparent
          opacity={activeNode === from || activeNode === to ? 0.5 : 0.2}
          lineWidth={activeNode === from || activeNode === to ? 1 : 0.55}
        />
      ))}

      <group ref={coreRef} position={[0.05, 0.48, 0.22]} onPointerOver={() => setActiveNode("core")} onPointerOut={() => setActiveNode("core")}>
        <mesh>
          <icosahedronGeometry args={[0.24, 1]} />
          <meshBasicMaterial color="#b8b0ff" wireframe transparent opacity={0.78} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#6c5ce7" transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.008, 8, 48]} />
          <meshBasicMaterial color="#6c5ce7" transparent opacity={0.58} />
        </mesh>
        <mesh rotation={[0.5, 0.2, 0]}>
          <torusGeometry args={[0.47, 0.005, 8, 48]} />
          <meshBasicMaterial color="#4834d4" transparent opacity={0.3} />
        </mesh>
        <Text position={[0.08, -0.42, 0]} fontSize={0.095} color="#ede9fe" anchorX="left" anchorY="middle" letterSpacing={0.08}>
          API / INTEGRATION
        </Text>
      </group>

      {nodes.filter((node) => !compact || ["web", "salesforce", "api", "rest", "database", "cloud"].includes(node.id)).map((node) => {
        const active = activeNode === node.id;
        const muted = node.group === "cloud";
        return (
          <group
            key={node.id}
            position={node.position}
            onPointerOver={(event) => {
              event.stopPropagation();
              setActiveNode(node.id);
            }}
            onPointerOut={() => setActiveNode("core")}
          >
            <mesh scale={active ? 1.18 : 1}>
              <sphereGeometry args={[node.size, 12, 12]} />
              <meshBasicMaterial color={active ? "#d8d3ff" : "#938bd0"} transparent opacity={muted ? 0.5 : active ? 0.95 : 0.7} />
            </mesh>
            <Text position={[0.1, 0.1, 0]} fontSize={active ? 0.075 : 0.064} color={active ? "#ede9fe" : muted ? "#706a8d" : "#9d97c0"} anchorX="left" anchorY="middle" letterSpacing={0.07}>
              {node.label}
            </Text>
          </group>
        );
      })}

      {packetPaths.map((_, index) => (
        <mesh key={`packet-${index}`} ref={(node) => { packetRefs.current[index] = node; }}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#ede9fe" />
        </mesh>
      ))}
    </group>
  );
}

function AboutArchitecture() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-[300px] w-full overflow-hidden sm:h-[350px] lg:h-[430px]" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 43 }}
        resize={{ scroll: false, debounce: { scroll: 50, resize: 0 } }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ArchitectureField reducedMotion={reducedMotion} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
        applications / APIs / enterprise systems / cloud
      </div>
    </div>
  );
}

export default AboutArchitecture;
