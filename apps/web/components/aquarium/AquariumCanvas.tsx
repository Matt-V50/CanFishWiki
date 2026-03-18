"use client";

import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Boid, BoidParams, createBoids, stepBoids } from "@/lib/boids";
import { getSpeciesById, getSpeciesBySlug, SPECIES_PROFILES } from "@/lib/speciesProfiles";
import { MODEL_REGISTRY } from "@/lib/modelRegistry";

function FishSchool({
  count,
  params,
  quality,
  onPick,
  selectedId,
  depthTargetY,
  depthStiffness,
  verticalDamping,
}: {
  count: number;
  params: BoidParams;
  quality: "high" | "low";
  onPick: (id: number) => void;
  selectedId: number | null;
  depthTargetY: number;
  depthStiffness: number;
  verticalDamping: number;
}) {
  const bounds = useMemo(() => ({ x: 10, y: 6, z: 6 }), []);
  const boidsRef = useRef<Boid[]>(createBoids(count, bounds));
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const dirVec = useMemo(() => new THREE.Vector3(), []);
  const baseForward = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  const { scene } = useGLTF(MODEL_REGISTRY.defaultFish) as { scene: THREE.Object3D };

  const fishGeometry = useMemo(() => {
    let best: { geo: THREE.BufferGeometry; score: number } | null = null;
    scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!(m as any).isMesh || !m.geometry) return;
      const name = (m.name || '').toLowerCase();
      // 跳过明显的容器/辅助几何
      if (name.includes('cube') || name.includes('box') || name.includes('plane') || name.includes('helper')) return;
      const attr = m.geometry.getAttribute('position');
      const score = attr ? attr.count : 0;
      if (!best || score > best.score) {
        best = { geo: m.geometry.clone(), score };
      }
    });
    return best?.geo ?? null;
  }, [scene]);

  const fishMaterial = useMemo(() => {
    let mat: THREE.Material | null = null;
    scene.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!mat && (m as any).isMesh && m.material) {
        const src = Array.isArray(m.material) ? m.material[0] : m.material;
        mat = (src as THREE.Material).clone();
      }
    });
    if (!mat) mat = new THREE.MeshStandardMaterial({ color: '#9fd8ff', metalness: 0.05, roughness: 0.6 });
    return mat;
  }, [scene]);

  useEffect(() => {
    boidsRef.current = createBoids(count, bounds);
  }, [count, bounds]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.033);
    const nextRaw = stepBoids(boidsRef.current, dt, params);

    // 习性：深度层偏好 + 垂直阻尼（避免“鸟群感”）
    const next = nextRaw.map((b) => {
      const yErr = depthTargetY - b.pos.y;
      const vy = (b.vel.y * verticalDamping) + yErr * depthStiffness * dt;
      return {
        ...b,
        vel: { ...b.vel, y: vy },
        pos: { ...b.pos, y: b.pos.y + vy * dt },
      };
    });

    boidsRef.current = next;

    const inst = meshRef.current;
    if (!inst) return;

    for (let i = 0; i < next.length; i++) {
      const b = next[i];
      // 水平朝向优先：保留少量垂直分量，避免“鸟群俯仰”
      dirVec.set(b.vel.x, b.vel.y * 0.25, b.vel.z).normalize();

      dummy.position.set(b.pos.x, b.pos.y, b.pos.z);
      dummy.quaternion.setFromUnitVectors(baseForward, dirVec);

      const speedMag = Math.sqrt(b.vel.x * b.vel.x + b.vel.y * b.vel.y + b.vel.z * b.vel.z);
      const stretch = Math.min(1.2, 0.9 + speedMag * 0.35);

      // 用尺度高亮替代颜色高亮（保留贴图材质）
      const selectedBoost = i === selectedId ? 1.2 : 1.0;
      const s = baseModelScale * selectedBoost;
      dummy.scale.set(s, s, s * stretch);

      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }

    inst.instanceMatrix.needsUpdate = true;
  });

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (typeof e.instanceId === "number") onPick(e.instanceId);
  };

  const fallbackGeometry = useMemo(() => new THREE.ConeGeometry(0.08, 0.28, quality === "high" ? 10 : 6), [quality]);

  const baseModelScale = useMemo(() => {
    const g = fishGeometry ?? fallbackGeometry;
    const box = new THREE.Box3().setFromBufferAttribute(g.getAttribute("position") as THREE.BufferAttribute);
    const size = new THREE.Vector3();
    box.getSize(size);
    const longest = Math.max(size.x || 0, size.y || 0, size.z || 0, 1e-6);
    // 目标鱼体最长边约 0.32（世界单位）
    return 0.32 / longest;
  }, [fishGeometry, fallbackGeometry]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[fishGeometry ?? fallbackGeometry, fishMaterial, count]}
      onPointerDown={onPointerDown}
    />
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
  const [quality, setQuality] = useState<"high" | "low">("high");
  const [selectedFishId, setSelectedFishId] = useState<number | null>(null);
  const [fps, setFps] = useState(60);
  const [dominantSpeciesSlug, setDominantSpeciesSlug] = useState("walleye");

  const dominant = getSpeciesBySlug(dominantSpeciesSlug);
  const speedFactor = timeOfDay === "night" ? 1.15 : 1;
  const tempFactor = waterTemp < 8 ? 0.75 : waterTemp > 20 ? 0.85 : 1;
  const finalSpeed = speed * speedFactor * tempFactor * dominant.sim.maxSpeedBase;
  const behaviorBias = Math.max(0, Math.min(1, (waterTemp - 6) / 14)) * (timeOfDay === "day" ? 1 : 0.8);

  const params: BoidParams = useMemo(
    () => ({
      maxSpeed: finalSpeed,
      neighborRadius: dominant.sim.neighborRadius,
      separationDistance: dominant.sim.separationDistance,
      alignWeight: dominant.sim.alignWeight + behaviorBias * 0.08,
      cohesionWeight: dominant.sim.cohesionWeight + behaviorBias * 0.05,
      separationWeight: dominant.sim.separationWeight + 0.12 - behaviorBias * 0.03,
      bounds: { x: 10, y: 6, z: 6 },
    }),
    [finalSpeed, dominant, behaviorBias]
  );

  useEffect(() => {
    if (selectedFishId !== null && selectedFishId >= count) setSelectedFishId(null);
  }, [count, selectedFishId]);

  useEffect(() => {
    if (fps < 28 && count > 80) {
      setCount((v) => Math.max(80, v - 20));
      setQuality("low");
    }
  }, [fps, count]);

  const selectedSpecies = selectedFishId === null ? null : getSpeciesById(selectedFishId);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16, marginTop: 20 }}>
      <div style={{ height: 500, borderRadius: 14, overflow: "hidden", border: "1px solid #2b3a66", position: "relative", userSelect: "none" }}>
        <Canvas
          camera={{ position: [0, 0.2, 11], fov: 42 }}
          dpr={quality === "high" ? [1, 1.5] : [1, 1.2]}
          onCreated={() => {
            let last = performance.now();
            let frames = 0;
            let raf = 0;
            const tick = () => {
              frames++;
              const now = performance.now();
              if (now - last >= 1000) {
                setFps(frames);
                frames = 0;
                last = now;
              }
              raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
            return () => cancelAnimationFrame(raf);
          }}
        >
          <color attach="background" args={[timeOfDay === "day" ? "#0b1d38" : "#050b16"]} />
          <ambientLight intensity={timeOfDay === "day" ? 0.65 : 0.35} />
          <directionalLight position={[6, 8, 5]} intensity={timeOfDay === "day" ? 1.1 : 0.6} />
          <Tank />
          <WaterFloor />
          <FishSchool
            count={count}
            params={params}
            quality={quality}
            onPick={setSelectedFishId}
            selectedId={selectedFishId}
            depthTargetY={dominant.sim.depthTargetY}
            depthStiffness={dominant.sim.depthStiffness}
            verticalDamping={dominant.sim.verticalDamping}
          />
        </Canvas>

        <div style={{ position: "absolute", top: 10, left: 10, padding: "4px 8px", fontSize: 12, borderRadius: 8, background: "rgba(0,0,0,.45)", color: "#d8e6ff" }}>
          FPS: {fps} · Quality: {quality}
        </div>
        <div style={{ position: "absolute", top: 10, right: 10, padding: "4px 8px", fontSize: 12, borderRadius: 8, background: "rgba(0,0,0,.35)", color: "#d8e6ff" }}>
          Aquarium Mode · Front View
        </div>
      </div>

      <aside style={{ background: "#131b33", borderRadius: 12, padding: 14 }}>
        <h3 style={{ marginTop: 0 }}>仿真控制</h3>

        <label style={{ display: "block", marginBottom: 12 }}>
          主导鱼种
          <select
            value={dominantSpeciesSlug}
            onChange={(e) => setDominantSpeciesSlug(e.target.value)}
            style={{ width: "100%", marginTop: 6, padding: 8, borderRadius: 8, background: "#0f1730", color: "#fff", border: "1px solid #2a3c70" }}
          >
            {SPECIES_PROFILES.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          鱼群数量：{count}
          <input type="range" min={20} max={220} step={10} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: "100%" }} />
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          基础游速：{speed.toFixed(1)}
          <input type="range" min={0.4} max={2.2} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} style={{ width: "100%" }} />
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          水温：{waterTemp}℃
          <input type="range" min={2} max={26} step={1} value={waterTemp} onChange={(e) => setWaterTemp(Number(e.target.value))} style={{ width: "100%" }} />
        </label>

        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button onClick={() => setTimeOfDay("day")} style={{ flex: 1, background: timeOfDay === "day" ? "#3a70ff" : "#253152", color: "#fff", border: 0, borderRadius: 8, padding: "8px 10px", cursor: "pointer" }}>白天</button>
          <button onClick={() => setTimeOfDay("night")} style={{ flex: 1, background: timeOfDay === "night" ? "#3a70ff" : "#253152", color: "#fff", border: 0, borderRadius: 8, padding: "8px 10px", cursor: "pointer" }}>夜晚</button>
        </div>

        <label style={{ display: "block", marginBottom: 12 }}>
          渲染质量
          <select value={quality} onChange={(e) => setQuality(e.target.value as "high" | "low")} style={{ width: "100%", marginTop: 6, padding: 8, borderRadius: 8, background: "#0f1730", color: "#fff", border: "1px solid #2a3c70" }}>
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
          <p style={{ opacity: 0.8, fontSize: 13, marginBottom: 0 }}>点击鱼群中的任意鱼体可查看习性卡片。</p>
        )}

        <p style={{ opacity: 0.8, fontSize: 13, marginTop: 12, marginBottom: 0 }}>
          当前主导鱼种：{dominant.name} · 速度系数：{finalSpeed.toFixed(2)} · 目标水层Y：{dominant.sim.depthTargetY}
        </p>
        <p style={{ opacity: 0.7, fontSize: 12, marginTop: 6, marginBottom: 0 }}>
          模型来源：{MODEL_REGISTRY.defaultFish}
        </p>
      </aside>
    </div>
  );
}

useGLTF.preload(MODEL_REGISTRY.defaultFish);
