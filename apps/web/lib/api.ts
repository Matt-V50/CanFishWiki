export type Species = { slug: string; name: string; season_peak?: string; habitat?: string };

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export async function fetchSpecies(): Promise<Species[]> {
  const res = await fetch(`${API_BASE}/api/species`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
