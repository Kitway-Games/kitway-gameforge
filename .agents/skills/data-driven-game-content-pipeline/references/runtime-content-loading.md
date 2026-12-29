# Runtime Content Loading & Caching

Even well-structured JSON packs can hurt mobile startup time if loaded monolithically or scanned linearly every frame.

## Boot vs Lazy Split

- **Boot Catalog (small, `< 50 KB` gzipped):** UI titles, difficulty metadata, core vehicle/item index, level list thumbnails & IDs.
- **Lazy Level / Chapter Bundles:** Detailed wave tables, mission dialogue keys, geometry hints, and heavy encounter configs fetched only when entering that mode or level.
- **Asset Preload Hints:** Expose `asset_paths[]` per level bundle so `progressive-game-loading` prefetches only the current + next level's textures/models/audio.

## Runtime Indexing & Immutability

```ts
export function indexById<T extends { readonly id: string }>(
  items: ReadonlyArray<T>,
  tableName: string
): ReadonlyMap<string, T> {
  const map = new Map<string, T>();
  for (const item of items) {
    if (map.has(item.id)) {
      throw new Error(`Duplicate id '${item.id}' in ${tableName}`);
    }
    map.set(item.id, Object.freeze({ ...item }));
  }
  return map;
}
```

- Prefer `Map.get(id)` (`O(1)`) over `array.find(...)` in hot loops.
- Freeze definitions in development/test builds so accidental mutation (e.g., applying a temporary upgrade directly onto `vehicleDef.max_speed_mps`) throws immediately instead of poisoning retries.
- Compute final runtime stats into a separate derived object (`baseStat * difficultyMult * upgradeMult`).

## Performance & Caching Hygiene

- Serve immutable content packs with content-hashed filenames (`content.a1b2c3.json`) and long `Cache-Control: public, max-age=31536000, immutable` headers.
- Avoid bundling huge unsplit localization dictionaries into the initial critical path — load only the active locale file.
- Measure JSON parse time on low/mid-tier mobile (`real-device-game-performance-testing`); if a single pack exceeds ~20–30 ms to parse, split it by chapter or zone.
