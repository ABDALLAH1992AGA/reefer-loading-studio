# Bundled PBR textures

All scanned maps are CC0 (public domain). Commercial use, no attribution required.
Source: [ambientCG](https://ambientcg.com/). Retrieved 2026-09-06 (kraft 2K + white + wood) and 2026-08-26 (pallet, floor).
Format in-repo: WebP. Metallic-roughness packed as G = roughness, B = metalness.

Nothing here is fetched at runtime. Vite serves these files from `client/public/textures/`.

| Use | Asset ID | Pack downloaded | Maps kept | Tile size | Why this asset |
|---|---|---|---|---|---|
| Kraft cartons (hero, 2K) | [Cardboard002](https://ambientcg.com/a/Cardboard002) | `Cardboard002_2K-JPG.zip` (23.3 MB) | Color, NormalGL, Roughness. AO baked from NormalGL slope + Displacement troughs (the 2K-JPG pack ships no AmbientOcclusion; flute creases are the map). Metalness filled black. | 0.50 m | Same liner as the previous 1K kit, upgraded because cartons fill the frame. Clean kraft, not torn (Cardboard001/003). Flute lives on the normal; AO darkens the troughs. |
| White printed cartons (1K) | [Paper001](https://ambientcg.com/a/Paper001) | `Paper001_1K-JPG.zip` (5.03 MB) | Color, NormalGL, Roughness. AO baked from NormalGL + Displacement. | 0.35 m | Bleached liner. Distinct albedo, normal and roughness from kraft — not a tinted cardboard. Paper fibre, no flute. |
| Plastic crate (procedural, 1K) | — (authored in-repo) | none | Color, NormalGL-style, packed MR, AO. Horizontal ribs, vertical posts, HDPE gloss. | 0.22 m | No ambientCG crate-rib asset. Built as a height-field rib mesh, not a kraft recolour. Roughness ~0.28 on the ribs, higher in the grooves; metallic 0.04. |
| Wood crate (1K) | [WoodSiding009](https://ambientcg.com/a/WoodSiding009) | `WoodSiding009_1K-JPG.zip` (4.26 MB) | Color, NormalGL, Roughness, Metalness, AmbientOcclusion | 1.20 × 0.60 m | Slatted timber. Pallet already uses Planks037A; this is a different board, so the crate is not the pallet re-tinted. |
| Pallet deck (1K) | [Planks037A](https://ambientcg.com/a/Planks037A) | `Planks037A_1K-JPG.zip` (5.55 MB) | Color, NormalGL, Roughness, Metalness, AmbientOcclusion | 1.20 m | Sawn boards with nails. Unchanged: seen at a distance, through the load. |
| T-floor (1K) | [DiamondPlate001](https://ambientcg.com/a/DiamondPlate001) | `DiamondPlate001_1K-JPG.zip` (7.16 MB) | Color, NormalGL, Roughness, Metalness. No AO in the pack. | 0.60 m | Unchanged. T-rails stay separate meshes. |

## Cargo of the loading bay (authored in-repo)

Computed from noise by `scripts/bake-cargo-textures.py` (numpy, SciPy, Pillow; fixed seeds, the same bytes on every run on the same library versions). No photograph and no download goes into them. Run `python scripts/bake-cargo-textures.py` to write them again.

| File | Covers | What it is |
|---|---|---|
| `carton/liner.webp` | 400 mm tile | Kraft linerboard: fibres, single darker hairs, flutes just showing |
| `carton/detail.webp` | 500 mm tile | Not a colour. R faint mottling, G and B how far the surface leans; shared by cartons and crates |
| `crate-wood/boards.webp` | 1200 mm × 8 rows of 150 mm | Fresh sawn pine: seven board faces and one row of sawn ends |
| `pallet/boards.webp` | the same layout | The same timber, used |

The bay (`client/src/game/bay/`) also reads `carton-white/color.webp` (Paper001, faint, under the print). The plastic crate there is modelled and takes no image. The other maps listed on this page serve the older studio scene.

Licence for ambientCG maps: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). ambientCG statement: free to use without attribution, including commercially.

Discarded from each zip (not shipped): Displacement (except as the kraft/paper AO source, not shipped), NormalDX, `.blend`, `.usdc`, `.mtlx`, `.tres`, preview PNG.

Print on cartons and crates (product name, weights, size, this-way-up, keep-dry) is a Babylon `DynamicTexture` generated at runtime from what the operator typed. It is not an image in this folder. No certification marks, standards logos, or origin claims.

Files in this folder after conversion:

```
carton/color.webp  carton/normal.webp  carton/mr.webp  carton/ao.webp          (2K)
carton-white/color.webp  carton-white/normal.webp  carton-white/mr.webp  carton-white/ao.webp
crate-plastic/color.webp crate-plastic/normal.webp crate-plastic/mr.webp crate-plastic/ao.webp
crate-wood/color.webp    crate-wood/normal.webp    crate-wood/mr.webp    crate-wood/ao.webp
pallet/color.webp  pallet/normal.webp  pallet/mr.webp  pallet/ao.webp
floor/color.webp   floor/normal.webp   floor/mr.webp
```

Bay cargo files: `carton/liner.webp`, `carton/detail.webp`, `crate-wood/boards.webp`, `pallet/boards.webp`: 285,290 bytes.

Payload of the scanned and studio maps: 23 WebP files. Before that pass: 10 files, 923,830 bytes (0.88 MB). After: 1,854,354 bytes (1.85 MB). Cap 12 MB. Floor and pallet stay 1K; only the carton hero surface is 2K.
