import * as THREE from 'three';

export interface BiomeManifestEntry {
  id:
    | 'cliff_granite'
    | 'alpine_scree'
    | 'glacier_snow'
    | 'forest_canopy'
    | 'temperate_meadow'
    | 'arid_steppe'
    | 'desert_dunes'
    | 'alluvial_farmland';
  label: string;
  file: string;
  source_asset: string;
  avg_rgb_linear: [number, number, number];
  tile_scale: number;
  trigger: Record<string, unknown>;
}

export interface BiomeTexturePack {
  ready: boolean;
  manifest: BiomeManifestEntry[];
  cliff_granite: THREE.Texture;
  alpine_scree: THREE.Texture;
  glacier_snow: THREE.Texture;
  forest_canopy: THREE.Texture;
  temperate_meadow: THREE.Texture;
  arid_steppe: THREE.Texture;
  desert_dunes: THREE.Texture;
  alluvial_farmland: THREE.Texture;
}

function makeFallbackTex(r: number, g: number, b: number): THREE.DataTexture {
  const data = new Uint8Array([r, g, b, 128, r, g, b, 132, r, g, b, 124, r, g, b, 128]);
  const t = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
}

let cachedPack: BiomeTexturePack | null = null;
let loadingPromise: Promise<BiomeTexturePack> | null = null;

export function getInitialBiomeTexturePack(): BiomeTexturePack {
  if (cachedPack) return cachedPack;
  cachedPack = {
    ready: false,
    manifest: [],
    cliff_granite: makeFallbackTex(112, 106, 100),
    alpine_scree: makeFallbackTex(130, 122, 112),
    glacier_snow: makeFallbackTex(236, 242, 248),
    forest_canopy: makeFallbackTex(46, 86, 52),
    temperate_meadow: makeFallbackTex(84, 118, 74),
    arid_steppe: makeFallbackTex(164, 146, 114),
    desert_dunes: makeFallbackTex(214, 186, 148),
    alluvial_farmland: makeFallbackTex(118, 114, 88),
  };
  return cachedPack;
}

/**
 * Loads `/biomes/manifest.json` and all 8 tagged CC0 drone/photogrammetry scanned RGBA seamless textures!
 * Each PNG stores: RGB = De-lighted Scanned Albedo, A = Normalized Scanned Micro-Height (0..1).
 */
export function loadTaggedBiomeTexturePack(): Promise<BiomeTexturePack> {
  if (cachedPack?.ready) return Promise.resolve(cachedPack);
  if (loadingPromise) return loadingPromise;

  const pack = getInitialBiomeTexturePack();
  const loader = new THREE.TextureLoader();

  const loadOne = (url: string): Promise<THREE.Texture> =>
    new Promise((resolve, reject) => {
      loader.load(
        url,
        (tex) => {
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = true;
          tex.anisotropy = 8;
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        reject
      );
    });

  loadingPromise = (async () => {
    try {
      const res = await fetch(import.meta.env.BASE_URL + 'biomes/manifest.json');
      if (!res.ok) return pack;
      const json = (await res.json()) as { biomes: BiomeManifestEntry[] };
      pack.manifest = json.biomes || [];

      await Promise.all(
        pack.manifest.map(async (entry) => {
          try {
            const tex = await loadOne(import.meta.env.BASE_URL + entry.file.slice(entry.file.startsWith('/') ? 1 : 0));
            pack[entry.id] = tex;
          } catch {
            // Keep fallback texture if one fails
          }
        })
      );
      pack.ready = true;
    } catch {
      // Keep fallback textures offline
    }
    return pack;
  })();

  return loadingPromise;
}


