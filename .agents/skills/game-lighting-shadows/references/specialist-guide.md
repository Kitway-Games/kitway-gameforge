# Game Lighting & Shadows — Technical Reference

## Mobile-First Lighting Recipe
- **1 key light + 1 hemisphere fill:** sky tint on top + bounced warm/dark ground tint below prevents harsh pitch-black silhouettes.
- **Baked light/AO where static:** baking static contact AO into ground/building textures looks richer than real-time SSAO at zero GPU cost.
- **Shadow discipline:** disable `castShadow` on small pebbles/foliage and `receiveShadow` on distant sky/terrain; tighten frustum tightly around camera focus.
