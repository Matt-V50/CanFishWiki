"use client";

import { useEffect, useState } from "react";
import type { Species } from "@/lib/api";
import AquariumCanvas from "@/components/aquarium/AquariumCanvas";

export default function HomePage() {
  const [species, setSpecies] = useState<Species[]>([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/species.json")
      .then((r) => {
        if (!r.ok) throw new Error(`Data error: ${r.status}`);
        return r.json();
      })
      .then(setSpecies)
      .catch((e) => setErr(e?.message || "无法读取 species.json"));
  }, []);

  return (
    <main style={{ maxWidth: 1160, margin: "0 auto", padding: "28px 20px" }}>
      <h1 style={{ marginTop: 0 }}>🎣 CanFishWiki</h1>
      <p>加拿大休闲钓鱼者鱼类习性平台（WebGL MVP）</p>

      <section style={{ marginTop: 16, background: "#131b33", borderRadius: 12, padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>鱼种列表（静态数据）</h2>
        {err ? <p style={{ color: "#ff8d8d" }}>数据异常：{err}</p> : null}
        <ul>
          {species.map((s) => (
            <li key={s.slug} style={{ marginBottom: 8 }}>
              <b>{s.name}</b>（{s.slug}）{s.season_peak ? ` · 旺季：${s.season_peak}` : ""}
              {s.habitat ? ` · 栖息：${s.habitat}` : ""}
            </li>
          ))}
        </ul>
      </section>

      <AquariumCanvas />
    </main>
  );
}
