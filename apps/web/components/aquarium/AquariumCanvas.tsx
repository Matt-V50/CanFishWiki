"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Boid, BoidParams, createBoids, stepBoids } from "@/lib/boids";

function FishSchool({ count, speed }: { count: number; speed: number }) {
  const bounds = { x: 10, y: 6, z: 6 };
  const params: BoidParams = {
    maxSpeed: speed,
    neighborRadius: 1.2,
    separationDistance: 0.45,
    alignWeight: 0.45,
    cohesionWeight: 0.35,
    separationWeight: 0.85,
    bounds,
  };

  const [boids, setBoids] = useState<Boid[]>(() => createBoids(count, bounds));
  const meshRefs = useRef<Array<THREE.Mesh | null>>([]);

  // reset school when count changes
  useMemo(() => {
    setBoids(createBoids(count, bounds));
  }, [count]);

  useFrame((_, delta) => {
    setBoids((prev) => {
      const next = stepBoids(prev, Math.min(delta, 0.033), params);
      next.forEach((b, i) => {
        const m = meshRefs.current[i];
        if (!m) return;
        m.position.set(b.pos.x, b.pos.y, b.pos.z);
        const dir = new THREE.Vector3(b.vel.x, b.vel.y, b.vel.z).normalize();
        m.lookAt(m.position.clone().add(dir));
      });
      return next;
    });
  });

  return (
    <group>
      {boids.map((b, i) => (
        <mesh key={b.id} ref={(el) => (meshRefs.current[i] = el)} position={[b.pos.x, b.pos.y, b.pos.z]}>
          <coneGeometry args={[0.08, 0.28, 8]} />
          <meshStandardMaterial color="#7ec8ff" metalness={0.05} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Tank() {
  return (
    <mesh>
      <boxGeometry args={[10, 6, 6]} />
      <meshPhysicalMaterial color="#77bdfb" transparent opacity={0.1} transmission={0.85} roughness={0.15} />
    </mesh>
  );
}

export default function AquariumCanvas() {
  const [count, setCount] = useState(60);
  const [speed, setSpeed] = useState(1.1);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, marginTop: 20 }}>
      <div style={{ height: 480, borderRadius: 14, overflow: "hidden", border: "1px solid #2b3a66" }}>
        <Canvas camera={{ position: [0, 2, 12], fov: 45 }}>
          <color attach="background" args={["#091224"]} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[6, 8, 5]} intensity={1.1} />
          <Tank />
          <FishSchool count={count} speed={speed} />
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>

      <aside style={{ background: "#131b33", borderRadius: 12, padding: 14 }}>
        <h3 style={{ marginTop: 0 }}>仿真控制</h3>
        <label style={{ display: "block", marginBottom: 12 }}>
          鱼群数量：{count}
          <input type="range" min={10} max={140} step={5} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: "100%" }} />
        </label>
        <label style={{ display: "block", marginBottom: 12 }}>
          游动速度：{speed.toFixed(1)}
          <input type="range" min={0.4} max={2.2} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} style={{ width: "100%" }} />
        </label>
        <p style={{ opacity: 0.8, fontSize: 13 }}>当前为 WebGL MVP：鱼缸容器 + Boids 群游 + 交互控制。下一步可替换真实鱼模型与水体 shader。</p>
      </aside>
    </div>
  );
}
