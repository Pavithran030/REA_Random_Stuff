export const MEGA_CATEGORIES = [
  {
    id: 'architecture',
    label: 'Core Engine',
    columns: 1,
    submenu: [
      {
        label: 'System Architecture',
        href: '/architecture/',
        featured: {
          tag: 'ARCHITECTURE',
          pill: 'Guide',
          title: 'Deterministic Scroll & Render Orchestration',
          desc: 'How Lenis smooth scroll, GSAP tickers, and WebGL render loops share one clock.',
          href: '/architecture/',
        },
      },
      {
        label: 'GLSL Shader Pipeline',
        href: '/shaders/',
        featured: {
          tag: 'SHADERS',
          pill: 'Deep Dive',
          title: 'Ordered Dithering, Ray Fields & Procedural Noise',
          desc: 'Custom fragment shaders rendered with zero external texture dependencies.',
          href: '/shaders/',
        },
      },
      {
        label: 'Procedural 3D Engine',
        href: '/3d-engine/',
        featured: {
          tag: '3D ENGINE',
          pill: 'Deep Dive',
          title: 'Spline Extrusion & Physical Light Rigs',
          desc: 'Interactive Three.js geometry with bounded draw calls and deterministic cleanup.',
          href: '/3d-engine/',
        },
      },
      {
        label: 'Security & Isolation',
        href: '/security/',
        featured: {
          tag: 'SECURITY',
          pill: 'Spec',
          title: 'Sandboxed WebGL & Safe Runtime Boundaries',
          desc: 'Scoped GPU contexts, explicit disposal, and zero third-party tracking scripts.',
          href: '/security/',
        },
      },
      {
        label: 'Capacity Model',
        href: '/pricing-model/',
        featured: {
          tag: 'CAPACITY',
          pill: 'Reference',
          title: 'Frame-Budget & Compute Unit Allocation',
          desc: 'Predictable pass budgets and scene complexity banding across viewports.',
          href: '/pricing-model/',
        },
      },
    ],
    featured: {
      tag: 'CORE ENGINE',
      title: 'One kinetic runtime for every interactive surface',
      desc: 'Modular shaders, extruded 3D geometry, and smooth scroll choreography in an open showcase.',
      href: '/architecture/',
    },
  },
  {
    id: 'ecosystem',
    label: 'Open Stack',
    columns: 1,
    submenu: [
      {
        label: 'Ecosystem Overview',
        href: '/ecosystem/',
        featured: {
          tag: 'ECOSYSTEM',
          pill: 'Stack',
          title: 'Built on Open Web Graphics Standards',
          desc: 'React, Three.js, GSAP ScrollTrigger, and Lenis working seamlessly together.',
          href: '/ecosystem/',
        },
      },
      {
        label: 'WebGL & GLSL Passes',
        href: '/shaders/',
        featured: {
          tag: 'RENDERING',
          pill: 'Module',
          title: 'Composable Fragment & Post-Processing Passes',
          desc: 'Bayer dithering grids, volumetric light rays, and interactive pixel fields.',
          href: '/shaders/',
        },
      },
      {
        label: 'Three.js & R3F Scenes',
        href: '/3d-engine/',
        featured: {
          tag: 'GEOMETRY',
          pill: 'Module',
          title: 'Declarative 3D Scene Choreography',
          desc: 'Scroll-driven camera rigs, reflective floor planes, and procedural meshes.',
          href: '/3d-engine/',
        },
      },
      {
        label: 'Interactive Sandbox',
        href: '/sandbox/',
        featured: {
          tag: 'SANDBOX',
          pill: 'Live',
          title: 'Test Kinetic Parameters in Real Time',
          desc: 'Inspect scene telemetry, configure render presets, and explore interactive demos.',
          href: '/sandbox/',
        },
      },
    ],
    featured: {
      tag: 'OPEN STACK',
      title: 'Composable primitives across the modern frontend stack',
      desc: 'Zero proprietary lock-in — pure WebGL shaders, standard React hooks, and open tooling.',
      href: '/ecosystem/',
    },
  },
  {
    id: 'domains',
    label: 'Use Cases',
    columns: 1,
    submenu: [
      {
        label: 'Scroll Storytelling',
        href: '/architecture/',
        featured: {
          tag: 'SCROLL',
          pill: 'Pattern',
          title: 'Pinned Multi-Stage Narrative Sequences',
          desc: 'Coordinate sticky 3D camera keyframes with synchronized editorial typography.',
          href: '/architecture/',
        },
      },
      {
        label: 'Procedural Surfaces',
        href: '/shaders/',
        featured: {
          tag: 'SHADERS',
          pill: 'Pattern',
          title: 'Animated Canvas & Shader Backgrounds',
          desc: 'Fluid shadows, angled light beams, and interactive ripple fields.',
          href: '/shaders/',
        },
      },
      {
        label: 'Data & Curve Motion',
        href: '/pricing-model/',
        featured: {
          tag: 'TELEMETRY',
          pill: 'Pattern',
          title: 'Scroll-Interpolated SVG Scaling Curves',
          desc: 'Smooth cubic Bezier morphing tied directly to viewport scroll progress.',
          href: '/pricing-model/',
        },
      },
      {
        label: 'Product Showcases',
        href: '/3d-engine/',
        featured: {
          tag: '3D SCENE',
          pill: 'Pattern',
          title: 'Metallic Emblem & Studio Lighting Rigs',
          desc: 'Multi-stop camera choreography with procedural environment lightformers.',
          href: '/3d-engine/',
        },
      },
    ],
    featured: {
      tag: 'SHOWCASES',
      title: 'Kinetic patterns engineered for real browsers',
      desc: 'From hero shaders to scroll-scrubbed 3D stages with accessible static fallbacks.',
      href: '/3d-engine/',
    },
  },
  {
    id: 'labs',
    label: 'vireo labs',
    columns: 1,
    directHref: '/research/',
    submenu: [],
    featured: {
      tag: 'LABS',
      title: 'Inside vireo labs: Experimental WebGL Research',
      desc: 'Exploring procedural dithering, custom shader math, and deterministic frame pacing.',
      href: '/research/',
    },
  },
  {
    id: 'about',
    label: 'Project',
    columns: 1,
    submenu: [
      {
        label: 'Architecture Notes',
        href: '/architecture/',
        featured: {
          tag: 'NOTES',
          pill: 'Overview',
          title: 'Inside the vireo Kinetic Runtime',
          desc: 'How each section balances GPU craft, smooth scrolling, and clean disposal.',
          href: '/architecture/',
        },
      },
      {
        label: 'Open Ecosystem',
        href: '/ecosystem/',
        featured: {
          tag: 'STACK',
          pill: 'Modules',
          title: 'Modular Libraries & Procedural Assets',
          desc: 'Pure inline vector geometry, procedural canvas fields, and clean open fonts.',
          href: '/ecosystem/',
        },
      },
      {
        label: 'Runtime Security',
        href: '/security/',
        featured: {
          tag: 'SAFETY',
          pill: 'Audit',
          title: 'Client-Only Execution & Resource Hygiene',
          desc: 'Zero telemetry trackers, strict error boundaries, and reduced-motion fallbacks.',
          href: '/security/',
        },
      },
    ],
    featured: {
      tag: 'OPEN SOURCE',
      title: 'An open-source kinetic WebGL & scroll showcase',
      desc: 'Built for visual engineers exploring shaders, 3D geometry, and responsive choreography.',
      href: '/architecture/',
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    columns: 1,
    submenu: [
      {
        label: 'Shader Reference',
        href: '/shaders/',
        featured: {
          tag: 'SHADERS',
          pill: 'Docs',
          title: 'GLSL Shader & Dither Reference',
          desc: 'Inspect fragment uniforms, ordered dithering matrices, and pixelation parameters.',
          href: '/shaders/',
        },
      },
      {
        label: '3D Pipeline Guide',
        href: '/3d-engine/',
        featured: {
          tag: '3D ENGINE',
          pill: 'Docs',
          title: 'Geometry, Lights & Camera Rigs',
          desc: 'See how extruded paths, environment lightformers, and damped cameras stay smooth.',
          href: '/3d-engine/',
        },
      },
      {
        label: 'Frame Budget Model',
        href: '/pricing-model/',
        featured: {
          tag: 'BUDGET',
          pill: 'Guide',
          title: 'Deterministic Compute & Frame Pacing',
          desc: 'Structuring render complexity bands so 60fps holds across devices.',
          href: '/pricing-model/',
        },
      },
      {
        label: 'vireo labs Notes',
        href: '/research/',
        featured: {
          tag: 'RESEARCH',
          pill: 'Labs',
          title: 'Experiments from vireo labs',
          desc: 'Deep dives into low-overhead WebGL primitives and canvas synthesis.',
          href: '/research/',
        },
      },
      {
        label: 'Open Sandbox',
        href: '/sandbox/',
        featured: {
          tag: 'SANDBOX',
          pill: 'Interactive',
          title: 'Launch the Live Kinetic Sandbox',
          desc: 'Experiment directly with scene controls, shader presets, and motion modes.',
          href: '/sandbox/',
        },
      },
    ],
    featured: {
      tag: 'GUIDES',
      title: 'Explore shaders, 3D scenes, and live sandbox presets',
      desc: 'Interactive modules and technical documentation across the entire showcase.',
      href: '/sandbox/',
    },
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Architecture',
    links: [
      { label: 'System Overview', href: '/architecture/' },
      { label: 'Shader Pipeline', href: '/shaders/' },
      { label: '3D Engine', href: '/3d-engine/' },
      { label: 'Runtime Security', href: '/security/' },
    ],
  },
  {
    title: 'Demos',
    links: [
      { label: 'Live Sandbox', href: '/sandbox/' },
      { label: 'vireo labs', href: '/research/' },
      { label: 'Capacity Model', href: '/pricing-model/' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Open Stack', href: '/ecosystem/' },
      { label: 'GLSL Reference', href: '/shaders/' },
      { label: 'Scene Choreography', href: '/3d-engine/' },
    ],
  },
  {
    title: 'Open Source',
    links: [
      { label: 'Sandbox Console', href: '/sandbox/' },
      { label: 'Core Engine Specs', href: '/architecture/' },
      { label: 'Labs Research', href: '/research/' },
    ],
  },
];
