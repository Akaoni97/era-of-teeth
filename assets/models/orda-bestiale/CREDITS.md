# Orda Bestiale 3D — Pacchetto GLB ottimizzato e verificato (Three.js r2026)

Tutti e 7 i `.glb` in questa cartella sono stati:
- ripuliti dalle animazioni inutilizzate (solo le 4–5 clip standard lette da `qClipFor`: `Idle`, `Walk`, `Run`/`Gallop`, `Attack`, `Death`);
- convertiti in puro glTF 2.0 `pbrMetallicRoughness` (rimossa l'estensione deprecata `KHR_materials_pbrSpecularGlossiness` da `bear.glb`);
- compressi nelle texture RGB opache (`bear.glb` 11,5 MB → 1,1 MB raw / 495 KB gzip; `bear_alpha.glb` 731 KB → 287 KB raw / 119 KB gzip);
- verificati caricandoli tutti e 7 nel bundle Three.js + GLTFLoader reale di `src/index.html` con **0 errori**.

## Licenze e Crediti da inserire nella schermata Crediti

- **Quaternius (CC0 — Pubblico Dominio)**: `stag.glb`, `fox.glb`, `husky.glb`, `snake.glb`, `rat.glb` (più `wolf`, `bull`, `spider` già presenti in `src/index.html`).
- **WildMesh_3D (CC BY 4.0 — uso commerciale consentito con attribuzione)**: `bear.glb` — *"Bear Animated Cel Shading 3D Model"* (`https://sketchfab.com/3d-models/bear-animated-cel-shading-3d-model-3befd34f44924848a75c3217c0bf3d3e`).
- **Khyoocumber (CC BY 4.0 — uso commerciale consentito con attribuzione)**: `bear_alpha.glb` — *"Monster Bear"* (`https://sketchfab.com/3d-models/monster-bear-c8a66dc8d77542e4853d494f0e86f61b`).
