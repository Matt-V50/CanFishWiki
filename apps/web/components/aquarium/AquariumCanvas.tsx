"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Boid, BoidParams, createBoids, stepBoids } from "@/lib/boids";

function FishSchool({
  count,
  baseSpeed,
  behaviorBias,
}: {
  count: number;
  baseSpeed: number;
  behaviorBias: number;
}) {
  const bounds = useMemo(() => ({ x: 10, y: 6, z: 6 }), []);
  const boidsRef = useRef<Boid[]>(createBoids(count, bounds));
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    boidsRef.current = createBoids(count, bounds);
  }, [count, bounds]);

  const params: BoidParams = useMemo(
    () => ({
      maxSpeed: baseSpeed,
      neighborRadius: 1.2,
      separationDistance: 0.45,
      alignWeight: 0.45 + behaviorBias * 0.2,
      cohesionWeight: 0.35 + behaviorBias * 0.15,
      separationWeight: 0.85 - behaviorBias * 0.2,
      bounds,
    }),
    [baseSpeed, behaviorBias, bounds]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.033);
    const next = stepBoids(boidsRef.current, dt, params);
    boidsRef.current = next;

    const inst = meshRef.current;
    if (!inst) return;

    for (let i = 0; i < next.length; i++) {
      const b = next[i];
      dummy.position.set(b.pos.x, b.pos.y, b.pos.z);
      const dir = new THREE.Vector3(b.vel.x, b.vel.y, b.vel.z).normalize();
      dummy.lookAt(dummy.position.clone().add(dir));
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <coneGeometry args={[0.08, 0.28, 8]} />
      <meshStandardMaterial color="#7ec8ff" metalness={0.05} roughness={0.5} />
    </instancedMesh>
  );
}

function Tank() {
  return (
    <mesh>
      <boxGeometry args={[10, 6, 6]} />
      <meshPhysicalMaterial
        color="#77bdfb"
        transparent
        opacity={0.1}
        transmission={0.85}
        roughness={0.15}
      />
    </mesh>
  );
}

function WaterFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.95, 0]}>
      <planeGeometry args={[9.8, 5.8, 1, 1]} />
      <meshStandardMaterial color="#0d2747" metalness={0.1} roughness={0.9} />
    </mesh>
  );
}

export default function AquariumCanvas() {
  const [count, setCount] = useState(80);
  const [speed, setSpeed] = useState(1.1);
  const [timeOfDay, setTimeOfDay] = useState<"day" | "night">("day");
  const [waterTemp, setWaterTemp] = useState(14);

  const speedFactor = timeOfDay === "night" ? 1.15 : 1;
  const tempFactor = waterTemp < 8 ? 0.75 : waterTemp > 20 ? 0.85 : 1;
  const finalSpeed = speed * speedFactor * tempFactor;

  // higher in day / medium temp => more grouping
  const behaviorBias = Math.max(0, Math.min(1, (waterTemp - 6) / 14)) * (timeOfDay === "day" ? 1 : 0.8);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16, marginTop: 20 }}>
      <div style={{ height: 500, borderRadius: 14, overflow: "hidden", border: "1px solid #2b3a66" }}>
        <Canvas camera={{ position: [0, 2, 12], fov: 45 }} dpr={[1, 1.5]}>
          <color attach="background" args={[timeOfDay === "day" ? "#0b1d38" : "#050b16"]} />
          <ambientLight intensity={timeOfDay === "day" ? 0.65 : 0.35} />
          <directionalLight position={[6, 8, 5]} intensity={timeOfDay === "day" ? 1.1 : 0.6} />
          <Tank />
          <WaterFloor />
          <FishSchool count={count} baseSpeed={finalSpeed} behaviorBias={behaviorBias} />
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>

      <aside style={{ background: "#131b33", borderRadius: 12, padding: 14 }}>
        <h3 style={{ marginTop: 0 }}>仿真控制</h3>
        <label style={{ display: "block", marginBottom: 12 }}>
          鱼群数量：{count}
          <input
            type="range"
            min={20}
            max={220}
            step={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          基础游速：{speed.toFixed(1)}
          <input
            type="range"
            min={0.4}
            max={2.2}
            step={0.1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          水温：{waterTemp}℃
          <input
            type="range"
            min={2}
            max={26}
            step={1}
            value={waterTemp}
            onChange={(e) => setWaterTemp(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </label>

        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button
            onClick={() => setTimeOfDay("day")}
            style={{
              flex: 1,
              background: timeOfDay === "day" ? "#3a70ff" : "#253152",
              color: "#fff",
              border: 0,
              borderRadius: 8,
              padding: "8px 10px",
              cursor: "pointer",
            }}
          >
            白天
          </button>
          <button
            onClick={() => setTimeOfDay("night")}
            style={{
              flex: 1,
              background: timeOfDay === "night" ? "#3a70ff" : "#253152",
              color: "#fff",
              border: 0,
              borderRadius: 8,
              padding: "8px 10px",
              cursor: "pointer",
            }}
          >
            夜晚
          </button>
        </div>

        <p style={{ opacity: 0.8, fontSize: 13, marginBottom: 0 }}>
          当前速度系数：{finalSpeed.toFixed(2)}（受时段与水温影响）
        </p>
      </aside>
    </div>
  );
}
