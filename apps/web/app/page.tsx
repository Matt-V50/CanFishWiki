import { fetchSpecies } from "@/lib/api";

export default async function HomePage() {
  let species = [] as Awaited<ReturnType<typeof fetchSpecies>>;
  let err = "";
  try {
    species = await fetchSpecies();
  } catch (e: any) {
    err = e?.message || "无法连接 API";
  }

  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: "32px 20px" }}>
      <h1 style={{ marginTop: 0 }}>🎣 CanFishWiki</h1>
      <p>加拿大休闲钓鱼者鱼类习性平台（MVP）</p>

      <section style={{ marginTop: 24, background: "#131b33", borderRadius: 12, padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>鱼种列表（来自 API）</h2>
        {err ? <p style={{ color: "#ff8d8d" }}>接口异常：{err}</p> : null}
        <ul>
          {species.map((s) => (
            <li key={s.slug} style={{ marginBottom: 8 }}>
              <b>{s.name}</b>（{s.slug}）
              {s.season_peak ? ` · 旺季：${s.season_peak}` : ""}
              {s.habitat ? ` · 栖息：${s.habitat}` : ""}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
