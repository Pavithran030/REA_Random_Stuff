# Contributing to vireo-kinetic-web

Thank you for your interest in contributing to `vireo-kinetic-web`!

## Getting Started

1. Fork the repository and create a branch from `main` with a clear name (for example, `feat/shader-preset` or `fix/scroll-cleanup`).
2. Install dependencies and run the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Make focused, well-structured changes following the formatting settings in `.editorconfig` (UTF-8, LF line endings, 2-space indentation, trailing newline).

## Engineering & Hygiene Standards

Before opening a pull request, please ensure:

- **Production build passes cleanly:**
  ```bash
  npm run build
  ```
- **WebGL & Three.js cleanup:** Any Three.js `BufferGeometry`, `Material`, `Texture`, `WebGLRenderer`, `requestAnimationFrame` loop, or GSAP `ScrollTrigger` instance created inside `useEffect` must be cleanly disposed or cancelled on unmount.
- **Reduced motion parity:** New animated bands must respect `prefers-reduced-motion` via `useReducedMotion` and provide a clean static fallback.
- **No proprietary trademarks or PII:** Do not add third-party company logos, brand names, copyrighted media/HDRIs/fonts, real personal contact details, tracking scripts, or cookie banners. Keep all badges, visuals, and copy original or procedurally generated.
- **Dependency disclosures:** If you add or update any dependency or asset, document its license accurately in `THIRD_PARTY_NOTICES.md`.

## License (Inbound = Outbound)

By submitting a pull request to this repository, you agree that your contributions are licensed under the project's [MIT License](LICENSE), and that you have the right to submit them under those terms.
