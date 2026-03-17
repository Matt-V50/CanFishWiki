"use client";

import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Boid, BoidParams, createBoids, stepBoids } from "@/lib/boids";

type SpeciesLite = {
  slug: string;
  name: string;
  seasonPeak: string;
  habitat: string;
};

const SPECIES_POOL: SpeciesLite[] = [
  { slug: "walleye", name: "Walleye", seasonPeak: "春秋", habitat: "深水岩礁/水草边缘" },
  { slug: "northern-pike", name: "Northern Pike", seasonPeak: "春季", habitat: "浅水水草区" },
  { slug: "largemouth-bass", name: "Largemouth Bass", seasonPeak: "夏季", habitat: "暖浅水沉木区" },
];

function FishSchool({
  count,
  baseSpeed,
  behaviorBias,
  quality,
  onPick,
  selectedId,
}: {
  count: number;
  baseSpeed: number;
  behaviorBias: number;
  quality: "high" | "low";
  onPick: (id: number) => void;
  selectedId: number | null;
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

  const color = useMemo(() => new THREE.Color(), []);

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

      // selected fish highlight
      color.set(i === selectedId ? "#ffcc66" : "#7ec8ff");
      inst.setColorAt(i, color);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  });

  const seg = quality === "high" ? 10 : 6;

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (typeof e.instanceId === "number") onPick(e.instanceId);
  };

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} onPointerDown={onPointerDown}>
      <coneGeometry args={[0.08, 0.28, seg]} />
      <meshStandardMaterial vertexColors metalness={0.05} roughness={0.5} />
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

function deriveSpeciesById(id: number): SpeciesLite {
  return SPECIES_POOL[id % SPECIES_POOL.length];
}

export default function AquariumCanvas() {
  const [count, setCount] = useState(80);
  const [speed, setSpeed] = useState(1.1);
  const [timeOfDay, setTimeOfDay] = useState<"day" | "night">("day");
  const [waterTemp, setWaterTemp] = useState(14);
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [selectedFishId, setSelectedFishId] = useState<number | null>(null);
  const [fps, setFps] = useState(60);

  const speedFactor = timeOfDay === "night" ? 1.15 : 1;
  const tempFactor = waterTemp < 8 ? 0.75 : waterTemp > 20 ? 0.85 : 1;
  const finalSpeed = speed * speedFactor * tempFactor;

  const behaviorBias = Math.max(0, Math.min(1, (waterTemp - 6) / 14)) * (timeOfDay === "day" ? 1 : 0.8);

  // soft auto-throttle by FPS
  useEffect(() => {
    if (fps < 28 && count > 80) {
      setCount((v) => Math.max(80, v - 20));
      setQuality("low");
    }
  }, [fps, count]);

  const selectedSpecies = selectedFishId === null ? null : deriveSpeciesById(selectedFishId);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16, marginTop: 20 }}>
      <div style={{ height: 500, borderRadius: 14, overflow: "hidden", border: "1px solid #2b3a66", position: "relative" }}>
        <Canvas
          camera={{ position: [0, 2, 12], fov: 45 }}
          dpr={quality === "high" ? [1, 1.5] : [1, 1.2]}
          onCreated={() => {
            let last = performance.now();
            let frames = 0;
            const tick = () => {
              frames++;
              const now = performance.now();
              if (now - last >= 1000) {
                setFps(frames);
                frames = 0;
                last = now;
              }
              requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }}
        >
          <color attach="background" args={[timeOfDay === "day" ? "#0b1d38" : "#050b16"]} />
          <ambientLight intensity={timeOfDay === "day" ? 0.65 : 0.35} />
          <directionalLight position={[6, 8, 5]} intensity={timeOfDay === "day" ? 1.1 : 0.6} />
          <Tank />
          <WaterFloor />
          <FishSchool
            count={count}
            baseSpeed={finalSpeed}
            behaviorBias={behaviorBias}
            quality={quality}
            onPick={setSelectedFishId}
            selectedId={selectedFishId}
          />
          <OrbitControls enablePan={false} />
        </Canvas>

        <div style={{ position: "absolute", top: 10, left: 10, padding: "4px 8px", fontSize: 12, borderRadius: 8, background: "rgba(0,0,0,.45)", color: "#d8e6ff" }}>
          FPS: {fps} · Quality: {quality}
        </div>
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

        <label style={{ display: "block", marginBottom: 12 }}>
          渲染质量
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value as "high" | "low")}
            style={{ width: "100%", marginTop: 6, padding: 8, borderRadius: 8, background: "#0f1730", color: "#fff", border: "1px solid #2a3c70" }}
          >
            <option value="high">高（画质优先）</option>
            <option value="low">低（性能优先）</option>
          </select>
        </label>

        {selectedSpecies ? (
          <div style={{ borderTop: "1px solid #2a3c70", paddingTop: 12, marginTop: 10 }}>
            <h4 style={{ margin: "0 0 8px 0" }}>已选中鱼体 #{selectedFishId}</h4>
            <p style={{ margin: "4px 0" }}><b>{selectedSpecies.name}</b>（{selectedSpecies.slug}）</p>
            <p style={{ margin: "4px 0", opacity: 0.85 }}>旺季：{selectedSpecies.seasonPeak}</p>
            <p style={{ margin: "4px 0", opacity: 0.85 }}>栖息：{selectedSpecies.habitat}</p>
          </div>
        ) : (
          <p style={{ opacity: 0.8, fontSize: 13, marginBottom: 0 }}>
            点击鱼群中的任意鱼体可查看习性卡片。
          </p>
        )}

        <p style={{ opacity: 0.8, fontSize: 13, marginTop: 12, marginBottom: 0 }}>
          当前速度系数：{finalSpeed.toFixed(2)}（受时段与水温影响）
        </p>
      </aside>
    </div>
  );
}
