export type SpeciesProfile = {
  slug: string;
  name: string;
  seasonPeak: string;
  habitat: string;
  sim: {
    maxSpeedBase: number;
    neighborRadius: number;
    separationDistance: number;
    alignWeight: number;
    cohesionWeight: number;
    separationWeight: number;
  };
};

export const SPECIES_PROFILES: SpeciesProfile[] = [
  {
    slug: "walleye",
    name: "Walleye",
    seasonPeak: "春秋",
    habitat: "深水岩礁/水草边缘",
    sim: {
      maxSpeedBase: 1.0,
      neighborRadius: 1.15,
      separationDistance: 0.42,
      alignWeight: 0.5,
      cohesionWeight: 0.35,
      separationWeight: 0.8,
    },
  },
  {
    slug: "northern-pike",
    name: "Northern Pike",
    seasonPeak: "春季",
    habitat: "浅水水草区",
    sim: {
      maxSpeedBase: 1.25,
      neighborRadius: 1.05,
      separationDistance: 0.5,
      alignWeight: 0.35,
      cohesionWeight: 0.28,
      separationWeight: 1.05,
    },
  },
  {
    slug: "largemouth-bass",
    name: "Largemouth Bass",
    seasonPeak: "夏季",
    habitat: "暖浅水沉木区",
    sim: {
      maxSpeedBase: 1.1,
      neighborRadius: 1.2,
      separationDistance: 0.45,
      alignWeight: 0.45,
      cohesionWeight: 0.4,
      separationWeight: 0.85,
    },
  },
];

export function getSpeciesById(id: number) {
  return SPECIES_PROFILES[id % SPECIES_PROFILES.length];
}

export function getSpeciesBySlug(slug: string) {
  return SPECIES_PROFILES.find((s) => s.slug === slug) ?? SPECIES_PROFILES[0];
}
