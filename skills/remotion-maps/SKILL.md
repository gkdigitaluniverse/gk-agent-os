---
name: remotion-maps
description: Remotion Map animation knowledge. Supports both Hindi (Devanagari/Hinglish) and English workflows.
version: 4.0.547
---

# Remotion Maps

Choose exactly one technique from the intended shot, then load only that technique's `TECHNIQUE.md`.
Every technique directory is self-contained and may be removed without breaking the others.

## [Static map](techniques/static-map/TECHNIQUE.md)

- Requires you grab a satellite image and mount it in a `<Img>` tag, and animate on top

## [Mapbox](techniques/mapbox/TECHNIQUE.md)

- Requires a Mapbox key
- Nicer styles by default
- Map can display a round globe when zoomed out
- Includes nice 3D buildings such as the Eiffel tower

## [MapLibre](techniques/maplibre/TECHNIQUE.md)

- Requires no API key, fully free
- Does not include 3D building

## [MapTiler](techniques/maptiler/TECHNIQUE.md)

- Uses MapTiler
- Annotations can be drawn on top of geographic features: borders, rivers, labels

## [CesiumJS](techniques/cesium/TECHNIQUE.md)

- Flythroughs through terrain and mountains
- "Flight simulator" perspective

## Bilingual Support (Hindi & English)

- Support both **Hindi (Devanagari / Hinglish)** and **English** seamlessly based on the user's prompt language.
- When the user writes in Hindi or requests Hindi video output, provide all scripts, plans, beat maps, captions, and explanations in natural **Hindi (Devanagari)** and ensure Devanagari fonts (such as `Noto Sans Devanagari`) are loaded properly for video rendering so characters and matras never break.
- When the user writes in English, deliver crisp, idiomatic **English** output.
