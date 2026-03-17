export const MODEL_REGISTRY = {
  defaultFish: "/models/cc0___carp_cyprinus_carpio_remesh.glb", // local fallback (currently active)
  targets: {
    carp: {
      uid: "c93d3091110a4ae2aed67a2063e84b03",
      viewerUrl: "https://sketchfab.com/3d-models/none-c93d3091110a4ae2aed67a2063e84b03",
      license: "CC0 Public Domain",
    },
    goatfish: {
      uid: "7bcab613023c4ecb94a0d25ce3dac6e5",
      viewerUrl: "https://sketchfab.com/3d-models/none-7bcab613023c4ecb94a0d25ce3dac6e5",
      license: "CC0 Public Domain",
    },
    stripey: {
      uid: "32e3ef9d5ea24bd3a05a282416f9baac",
      viewerUrl: "https://sketchfab.com/3d-models/none-32e3ef9d5ea24bd3a05a282416f9baac",
      license: "CC0 Public Domain",
    },
  },
  species: {
    walleye: "/models/cc0___carp_cyprinus_carpio_remesh.glb",
    "northern-pike": "/models/cc0___carp_cyprinus_carpio_remesh.glb",
    "largemouth-bass": "/models/cc0___carp_cyprinus_carpio_remesh.glb",
  },
} as const;

export const MODEL_ATTRIBUTION = {
  source: "Poly Pizza",
  author: "jeremy",
  model: "Fish",
  url: "https://poly.pizza/m/52s3JpUSjmX",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
};
