export const ECOSYSTEM_BADGES = [
  { name: 'Northstar', kind: 'northstar' },
  { name: 'Helios', kind: 'helios' },
  { name: 'StrataOps', kind: 'strataops' },
  { name: 'KubeMesh', kind: 'kubemesh' },
  { name: 'QuarryDB', kind: 'quarrydb' },
  { name: 'VectorIO', kind: 'vectorio' },
  { name: 'DriftCore', kind: 'driftcore' },
];

export const ACCESS_GAP_STAGES = [
  {
    eyebrow: 'Core Architecture',
    headline: ['The browser canvas is ready.'],
    sub: 'WebGL and GPU primitives advance every release.',
  },
  {
    eyebrow: 'Shader Pipeline',
    headline: ['Most interfaces barely touch it.'],
    sub: 'Not because of hardware. Not because of latency.',
  },
  {
    eyebrow: 'The Render Gap',
    headline: ['It’s a ', 'choreography', ' gap.'],
    sub: 'The shaders exist. Deterministic scroll synthesis is missing.',
  },
  {
    eyebrow: 'vireo · Geometry',
    headline: ['Extrude procedural meshes.'],
    sub: 'Spline rails, bevels, and physical light rigs.',
  },
  {
    eyebrow: 'vireo · Shaders',
    headline: ['Compose custom GLSL fields.'],
    sub: 'Ordered dithering, ray fields, and noise passes.',
  },
  {
    eyebrow: 'vireo · Runtime',
    headline: ['Synchronize scroll and frame.'],
    sub: 'Interpolated Lenis motion and zero-jank RAF loops.',
  },
  {
    eyebrow: 'vireo · Synthesis',
    headline: ['Compound motion clarity.'],
    sub: 'Every scroll tick drives the visual pipeline.',
  },
  {
    eyebrow: 'Scroll Choreography',
    headline: ['The ', 'motion', ' is the showcase.'],
    sub: 'Inspect shaders, 3D geometry, and timing live in the sandbox.',
  },
];

const SCALE_CATEGORIES = [
  { label: 'Indie Studio', oldAccess: 18 },
  { label: 'Seed Startup', oldAccess: 36 },
  { label: 'Product Team', oldAccess: 56 },
  { label: 'Platform Group', oldAccess: 78 },
  { label: 'Global Mesh', oldAccess: 100 },
];

export const EVERYONE_DATA = {
  eyebrow: 'Fidelity ≠ Team Size',
  headline: "Frontier quality shouldn't depend on [[team size]].",
  sub: 'Custom GLSL shaders and 60fps 3D used to belong solely to specialized graphics studios. **We break that correlation.** Core Engine packages open visual primitives so every project ships at the same frame ceiling.',
  organizations: SCALE_CATEGORIES,
  categories: SCALE_CATEGORIES,
  axisX: 'Team scale & hardware tier →',
  axisY: '↑ Visual fidelity',
  statusStart: 'Visual polish pooled where graphics budgets were largest',
  equalizedHeadline: "Scale changes. [[Precision doesn't.]]",
  payoffLines: ['Different hardware.', 'Same shaders.', 'Same frame rate.'],
  payoffKicker: "Fidelity is no longer a function of team size. [[It's an open primitive.]]",
};

export const ENGINE_DATA = {
  headerTitle: 'Where kinetic systems run in production',
  panels: [
    {
      id: 'hero',
      panelClass: 'sb-panel-hero',
      alignClass: 'sb-panel-shell-left',
      isHero: true,
      eyebrow: 'Shaders & Compute',
      title: ['The render loop,', 'against your viewport.'],
      body: 'Core Engine stays unified across routes; the uniforms it binds and the passes it schedules adapt by scene — starting with deterministic fragment shaders running at 60fps.',
    },
    {
      id: 'performance',
      panelClass: 'sb-panel-performance',
      alignClass: 'sb-panel-shell-right',
      isHero: false,
      eyebrow: '3D Geometry',
      title: ['Procedural form,', 'hardware accelerated.'],
      body: 'Extruded meshes and analytical light rigs as the runtime spec; crisp silhouette motion as the output.',
    },
    {
      id: 'aero',
      panelClass: 'sb-panel-aero',
      alignClass: 'sb-panel-shell-left',
      isHero: false,
      eyebrow: 'Data Streams',
      title: ['Smooth by', 'construction.'],
      body: 'Scroll-linked, spring-damped, and telemetry-aware by construction.',
    },
    {
      id: 'detail',
      panelClass: 'sb-panel-detail',
      alignClass: 'sb-panel-shell-left',
      isHero: false,
      eyebrow: 'Runtime Isolation',
      title: ['Clean disposal', 'upstream.'],
      body: 'Scoped WebGL contexts upstream, deterministic GPU cleanup as a first-class guarantee.',
    },
  ],
};

export const LABS_DATA = {
  identityTitle: 'vireo labs',
  exploreText: 'Explore vireo labs',
  exploreHref: '/research/',
  layers: [
    {
      id: 'shader',
      label: 'Shader',
      micro: 'GLSL layer',
      doWhat: 'Start with the fragment math layer.',
    },
    {
      id: 'scene',
      label: 'Scenegraph',
      micro: 'More control',
      doWhat: 'Control more of the render pipeline underneath it.',
    },
    {
      id: 'metal',
      label: 'Metal',
      micro: 'Fewer abstractions',
      doWhat: 'Strip away wrappers that constrain frame pacing.',
    },
  ],
  dependencyTitle: ['Less overhead.', 'More control.'],
  doWhatHeadline: 'We push visual engineering deeper into WebGL.',
  microLabels: [
    { num: '01', label: 'Source', line: 'Primitives you own.' },
    { num: '02', label: 'Pipeline', line: 'Pipelines you control.' },
    { num: '03', label: 'Openness', line: 'Zero lock-in.' },
  ],
  permanent: {
    eyebrow: 'The web platform moves.',
    mid: 'Every frame.',
    punch: 'Built to stay smooth.',
    line: 'Not just to demo once.',
  },
};

export const STACK_BADGES = [
  { name: 'EdgeGrid', kind: 'edgegrid' },
  { name: 'PulseCompute', kind: 'pulsecompute' },
  { name: 'CipherMesh', kind: 'ciphermesh' },
  { name: 'DataLoom', kind: 'dataloom' },
  { name: 'StreamForge', kind: 'streamforge' },
  { name: 'CoreRuntime', kind: 'coreruntime' },
];
