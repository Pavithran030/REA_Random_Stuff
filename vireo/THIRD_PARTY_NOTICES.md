# Third-Party Notices

This project (`vireo-kinetic-web`) is licensed under the [MIT License](LICENSE). It bundles and depends on the following open-source libraries, typefaces, and build tools, each governed by its own license terms.

## Summary of Dependencies

### Runtime Libraries

| Package | Version Spec (`package.json`) | License | Notes |
| --- | --- | --- | --- |
| `react` | `^19.0.0` | MIT | UI component runtime |
| `react-dom` | `^19.0.0` | MIT | DOM renderer for React |
| `three` | `^0.175.0` | MIT | WebGL / Three.js 3D engine & `SVGLoader` |
| `@react-three/fiber` | `^9.0.0` | MIT | React reconciler for Three.js |
| `@react-three/drei` | `^10.0.0` | MIT | `<Environment>` & `<Lightformer>` helpers |
| `lenis` | `^1.3.23` | MIT | Smooth wheel/scroll interpolation |
| `gsap` | `^3.12.7` | GreenSock Standard "No Charge" License | Animation ticker & `ScrollTrigger` (see notice below) |

### Bundled Typefaces (Fontsource)

All typefaces are self-hosted via Fontsource packages and governed by the **SIL Open Font License 1.1 (`OFL-1.1`)**:

| Package | Version Spec (`package.json`) | Font Family | License |
| --- | --- | --- | --- |
| `@fontsource-variable/dm-sans` | `^5.3.0` | DM Sans Variable | SIL OFL 1.1 |
| `@fontsource-variable/manrope` | `^5.3.0` | Manrope Variable | SIL OFL 1.1 |
| `@fontsource-variable/doto` | `^5.3.0` | Doto Variable | SIL OFL 1.1 |
| `@fontsource-variable/jetbrains-mono` | `^5.3.0` | JetBrains Mono Variable | SIL OFL 1.1 |
| `@fontsource/ibm-plex-serif` | `^5.3.0` | IBM Plex Serif | SIL OFL 1.1 |
| `@fontsource/ibm-plex-mono` | `^5.3.0` | IBM Plex Mono | SIL OFL 1.1 |

Under SIL OFL 1.1 (`https://openfontlicense.org`), these fonts may be freely used, embedded, and redistributed alongside this application provided they are not sold by themselves and original font license/copyright notices bundled in `node_modules/@fontsource*` are preserved in distributions.

### Development & Build Tooling

| Package | Version Spec (`package.json`) | License | Notes |
| --- | --- | --- | --- |
| `vite` | `^6.2.0` | MIT | Dev server & production bundler |
| `@vitejs/plugin-react` | `^4.3.4` | MIT | React Fast Refresh & JSX transform |

---

## Important Licensing Notice for GSAP (`gsap`)

While `vireo-kinetic-web` source code is MIT-licensed, `gsap` core (currently specified at `^3.12.7` in `package.json`) is distributed under **GreenSock's Standard "No Charge" License** (`https://gsap.com/standard-license`), which is **not** an OSI-approved MIT license.

- Standard non-commercial use and typical single-site implementations are generally covered by GreenSock's "No Charge" license.
- **Commercial redistribution notice:** If you modify, repackage, or distribute builds of this project in a commercial context—especially in paid themes, multi-tenant SaaS templates, or products sold/licensed to multiple end users—you must review GreenSock's official licensing terms (`https://gsap.com/licensing/`) to determine whether a commercial GreenSock license is required, or replace `gsap` / `ScrollTrigger` with an OSI-approved alternative.

---

## Original Project Code & Procedural Assets

All visual effects and assets shipped in `src/` and `public/` are original, procedurally generated MIT-licensed works with **zero** third-party trademarks, external HDRIs, proprietary fonts, or scraped external imagery:

- **GLSL3 Pixel Shader (`src/components/PixelBlastBg.jsx`):** Original WebGL2/GLSL3 ordered-Bayer dithering and interactive click-ripple fragment shader.
- **2D Canvas Ordered-Dither Fields (`src/components/DitherField.jsx`):** Original 8×8 Bayer matrix wave quantization fields rendered directly to `<canvas>`.
- **Procedural 3D Light Rigs & Geometry (`src/components/EngineSection.jsx`, `src/components/AccessGapSection.jsx`, `src/components/LabsMark3D.jsx`, `src/utils/emblemGeometry.js`):** Original extruded 4-petal geometric prism emblem, `CatmullRomCurve3` rail meshes with procedural canvas bump maps, and procedural `<Environment>` / `<Lightformer>` studio lighting (no external `.hdr` environment maps).
- **Procedural Point-Cloud Rays (`src/components/LightRaysBg.jsx`):** Original 2,400-point `THREE.PointsMaterial` field modulated via `onBeforeCompile`.
- **Procedural Caustic & Turbulence Masks (`src/components/EtherealShadow.jsx`):** Original offscreen-canvas tapered ribbon masks and seeded Mulberry32 grain textures animated with SVG `<feTurbulence>` and `<feDisplacementMap>`.
- **Custom Vector Marks & Badges (`src/components/ShowcaseIcons.jsx`, `public/favicon.svg`):** Original abstract geometric marks and UI iconography.
