import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Points, PointMaterial, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

function NetworkPoints({ count = 120, animated = true }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seed = i + count;
      const radius = 2.2 + ((seed * 17) % 100) / 100 * 1.8;
      const angle = ((seed * 47) % 360) * (Math.PI / 180);
      values[i * 3] = Math.cos(angle) * radius * (0.5 + ((seed * 13) % 50) / 100);
      values[i * 3 + 1] = (((seed * 29) % 100) / 100 - 0.5) * 3.3;
      values[i * 3 + 2] = Math.sin(angle) * radius * 0.45;
    }
    return values;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current && animated) ref.current.rotation.y += delta * 0.035;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color="#8a7cf0" size={0.025} sizeAttenuation depthWrite={false} opacity={0.72} />
    </Points>
  );
}

function PrimaryNetwork({ animated = true, calm = false }) {
  const nodes = useMemo(
    () => [
      { id: "salesforce", label: "SALESFORCE", position: [-2.25, 1.35, 0.15], size: 0.075 },
      { id: "java", label: "JAVA", position: [-2.25, -0.7, 0.1], size: 0.065 },
      { id: "mulesoft", label: "MULESOFT", position: [-0.25, 0.25, 0.3], size: 0.13, hub: true },
      { id: "api", label: "API", position: [1.25, 1.15, 0.15], size: 0.075 },
      { id: "database", label: "DATABASE", position: [2.35, 0.15, 0.05], size: 0.08 },
      { id: "cloud", label: "CLOUD", position: [0.85, -1.2, 0.1], size: 0.07 },
      { id: "external", label: "EXTERNAL SYSTEMS", position: [2.05, -1.15, -0.05], size: 0.065 },
    ],
    [],
  );
  const flowRoutes = useMemo(
    () => [
      ["salesforce", "mulesoft", "api", "database"],
      ["salesforce", "mulesoft", "java"],
      ["salesforce", "mulesoft", "cloud", "external"],
    ],
    [],
  );
  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map(node => [node.id, node])),
    [nodes],
  );
  const edges = useMemo(() => {
    const uniqueEdges = new Set();
    flowRoutes.forEach(route => {
      route.slice(0, -1).forEach((source, index) => {
        const target = route[index + 1];
        uniqueEdges.add(`${source}:${target}`);
      });
    });
    return [...uniqueEdges].map(edge => edge.split(":"));
  }, [flowRoutes]);
  const packetRef = useRef();
  const packetMaterialRef = useRef();
  const nodeRefs = useRef({});
  const pulseState = useRef({});
  const flowState = useRef({
    routeIndex: 0,
    segmentIndex: 0,
    phase: "travel",
    elapsed: 0,
  });

  const pulseNode = nodeId => {
    pulseState.current[nodeId] = 1;
  };

  const getSegmentDuration = (sourceId, targetId) => {
    const source = nodeMap[sourceId].position;
    const target = nodeMap[targetId].position;
    const distance = Math.hypot(
      target[0] - source[0],
      target[1] - source[1],
      target[2] - source[2],
    );
    return Math.max(1, (distance / 1.45) * (calm ? 1.8 : 1));
  };

  useFrame((_, delta) => {
    if (!packetRef.current) return;
    if (!animated) {
      packetRef.current.visible = false;
      if (packetMaterialRef.current) packetMaterialRef.current.opacity = 0;
      return;
    }
    packetRef.current.visible = true;
    const state = flowState.current;
    let remaining = delta;

    while (remaining > 0) {
      const route = flowRoutes[state.routeIndex];
      const atLastNode = state.segmentIndex >= route.length - 1;
      const duration =
        state.phase === "pause"
          ? 0.32
          : state.phase === "cooldown"
            ? 0.5
            : getSegmentDuration(route[state.segmentIndex], route[state.segmentIndex + 1]);
      const available = duration - state.elapsed;

      if (remaining < available) {
        state.elapsed += remaining;
        remaining = 0;
        continue;
      }

      remaining -= available;
      state.elapsed = 0;

      if (state.phase === "travel") {
        const arrivedAt = route[state.segmentIndex + 1];
        pulseNode(arrivedAt);
        if (arrivedAt === "mulesoft") {
          state.phase = "pause";
        } else if (state.segmentIndex + 1 >= route.length - 1) {
          state.phase = "cooldown";
        } else {
          state.segmentIndex += 1;
        }
      } else if (state.phase === "pause") {
        state.segmentIndex += 1;
        state.phase = "travel";
      } else if (state.phase === "cooldown" || atLastNode) {
        state.routeIndex = (state.routeIndex + 1) % flowRoutes.length;
        state.segmentIndex = 0;
        state.phase = "travel";
      }
    }

    const route = flowRoutes[state.routeIndex];
    const sourceId = route[state.segmentIndex];
    const targetId = route[state.segmentIndex + 1];
    const currentNodeId = state.phase === "pause" || state.phase === "cooldown"
      ? route[state.segmentIndex + 1]
      : null;
    const source = nodeMap[currentNodeId || sourceId].position;
    const target = currentNodeId ? source : nodeMap[targetId].position;
    const progress = state.phase === "travel"
      ? Math.min(state.elapsed / getSegmentDuration(sourceId, targetId), 1)
      : 0;

    packetRef.current.position.set(
      source[0] + (target[0] - source[0]) * progress,
      source[1] + (target[1] - source[1]) * progress,
      source[2] + (target[2] - source[2]) * progress,
    );
    packetRef.current.scale.setScalar(state.phase === "pause" ? 1.15 : calm ? 0.68 : 0.85);
    if (packetMaterialRef.current) {
      packetMaterialRef.current.opacity = state.phase === "cooldown" ? 0 : calm ? 0.58 : 0.92;
    }
    packetRef.current.rotation.z += delta * 0.2;

    nodes.forEach(node => {
      const currentPulse = pulseState.current[node.id] || 0;
      const nodeRef = nodeRefs.current[node.id];
      if (nodeRef) nodeRef.scale.setScalar(1 + currentPulse * (calm ? 0.09 : 0.16));
      pulseState.current[node.id] = Math.max(0, currentPulse - delta * 2.8);
    });
  });

  return (
    <group>
      {edges.map(([sourceId, targetId]) => (
        <Line
          key={`${sourceId}-${targetId}`}
          points={[nodeMap[sourceId].position, nodeMap[targetId].position]}
          color="#6c5ce7"
          transparent
          opacity={sourceId === "salesforce" ? 0.56 : 0.28}
          lineWidth={sourceId === "salesforce" ? 1 : 0.65}
        />
      ))}
      {nodes.map(node => (
        <group
          key={node.id}
          ref={nodeRef => {
            nodeRefs.current[node.id] = nodeRef;
          }}
          position={node.position}
        >
          <mesh>
            <sphereGeometry args={[node.size, node.hub ? 18 : 12, node.hub ? 18 : 12]} />
            <meshBasicMaterial color={node.hub ? "#c3bcff" : "#8a7cf0"} />
          </mesh>
          {node.hub && (
            <mesh scale={1.8}>
              <sphereGeometry args={[node.size, 16, 16]} />
              <meshBasicMaterial color="#6c5ce7" transparent opacity={0.12} />
            </mesh>
          )}
          <Text
            position={[0.08, node.label === "JAVA" || node.label === "CLOUD" ? -0.18 : 0.18, 0]}
            fontSize={0.075}
            color="#9d97c0"
            anchorX="left"
            anchorY="middle"
            letterSpacing={0.08}
          >
            {node.label}
          </Text>
        </group>
      ))}
      <mesh ref={packetRef} position={nodeMap.salesforce.position}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial ref={packetMaterialRef} color="#ede9fe" transparent opacity={0.92} />
      </mesh>
    </group>
  );
}

function FallbackNetwork() {
  return (
    <div className="network-fallback" aria-hidden="true">
      <span /><span /><span /><span /><span /><span />
      <i /><i /><i /><i /><i />
    </div>
  );
}

function IntegrationNetwork({ calm = false }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  return (
    <div className={`relative h-[320px] w-full sm:h-[420px] ${calm ? "opacity-70" : ""}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        fallback={<FallbackNetwork />}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.4} />
        <NetworkPoints count={calm || reducedMotion ? 70 : 145} animated={!reducedMotion} />
        <PrimaryNetwork animated={!reducedMotion} calm={calm} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={calm ? 0.12 : 0.3} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-8 left-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
        systems / integration / data flow
      </div>
    </div>
  );
}

export default IntegrationNetwork;
