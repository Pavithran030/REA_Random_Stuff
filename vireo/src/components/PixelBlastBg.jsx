import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
void main() {
  gl_Position = vec4(position, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec3  uColor;
uniform vec2  uResolution;
uniform float uTime;
uniform float uPixelSize;
uniform float uScale;
uniform float uDensity;
uniform float uPixelJitter;
uniform int   uEnableRipples;
uniform float uRippleSpeed;
uniform float uRippleThickness;
uniform float uRippleIntensity;
uniform float uEdgeFade;

uniform int   uShapeType;
const int SHAPE_SQUARE   = 0;
const int SHAPE_CIRCLE   = 1;
const int SHAPE_TRIANGLE = 2;
const int SHAPE_DIAMOND  = 3;

const int MAX_CLICKS = 10;

uniform vec2  uClickPos  [MAX_CLICKS];
uniform float uClickTimes[MAX_CLICKS];

out vec4 fragColor;

float Bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2. + a.y * a.y * .75);
}
#define Bayer4(a) (Bayer2(.5*(a))*0.25+Bayer2(a))
#define Bayer8(a) (Bayer4(.5*(a))*0.25+Bayer2(a))

float hash11(float n){ return fract(sin(n)*43758.5453); }

float vnoise(vec3 p){
  vec3 ip = floor(p);
  vec3 fp = fract(p);
  float n000 = hash11(dot(ip+vec3(0,0,0),vec3(1,57,113)));
  float n100 = hash11(dot(ip+vec3(1,0,0),vec3(1,57,113)));
  float n010 = hash11(dot(ip+vec3(0,1,0),vec3(1,57,113)));
  float n110 = hash11(dot(ip+vec3(1,1,0),vec3(1,57,113)));
  float n001 = hash11(dot(ip+vec3(0,0,1),vec3(1,57,113)));
  float n101 = hash11(dot(ip+vec3(1,0,1),vec3(1,57,113)));
  float n011 = hash11(dot(ip+vec3(0,1,1),vec3(1,57,113)));
  float n111 = hash11(dot(ip+vec3(1,1,1),vec3(1,57,113)));
  vec3 w = fp*fp*fp*(fp*(fp*6.0-15.0)+10.0);
  float x00 = mix(n000,n100,w.x);
  float x10 = mix(n010,n110,w.x);
  float x01 = mix(n001,n101,w.x);
  float x11 = mix(n011,n111,w.x);
  float y0  = mix(x00,x10,w.y);
  float y1  = mix(x01,x11,w.y);
  return mix(y0,y1,w.z)*2.0-1.0;
}

float fbm2(vec2 uv, float t){
  vec3 p = vec3(uv*uScale, t);
  float amp=1.0, freq=1.0, sum=1.0;
  for(int i=0;i<5;++i){ sum+=amp*vnoise(p*freq); freq*=1.25; amp*=1.0; }
  return sum*0.5+0.5;
}

float maskCircle(vec2 p, float cov){
  float r = sqrt(cov)*.25;
  float d = length(p-0.5)-r;
  float aa = 0.5*fwidth(d);
  return cov*(1.0-smoothstep(-aa,aa,d*2.0));
}

float maskTriangle(vec2 p, vec2 id, float cov){
  bool flip = mod(id.x+id.y,2.0)>0.5;
  if(flip) p.x=1.0-p.x;
  float r=sqrt(cov);
  float d=p.y-r*(1.0-p.x);
  float aa=fwidth(d);
  return cov*clamp(0.5-d/aa,0.0,1.0);
}

float maskDiamond(vec2 p, float cov){
  float r=sqrt(cov)*0.564;
  return step(abs(p.x-0.49)+abs(p.y-0.49),r);
}

void main(){
  float pixelSize = uPixelSize;
  vec2 fragCoord  = gl_FragCoord.xy - uResolution*.5;
  float aspectRatio = uResolution.x/uResolution.y;

  vec2 pixelId  = floor(fragCoord/pixelSize);
  vec2 pixelUV  = fract(fragCoord/pixelSize);

  float cellPixelSize = 8.0*pixelSize;
  vec2  cellId    = floor(fragCoord/cellPixelSize);
  vec2  cellCoord = cellId*cellPixelSize;
  vec2  uv        = cellCoord/uResolution*vec2(aspectRatio,1.0);

  float base = fbm2(uv, uTime*0.05);
  base = base*0.5-0.65;

  float feed = base+(uDensity-0.5)*0.3;

  float speed     = uRippleSpeed;
  float thickness = uRippleThickness;
  const float dampT=1.0, dampR=10.0;

  if(uEnableRipples==1){
    for(int i=0;i<MAX_CLICKS;++i){
      vec2 pos=uClickPos[i];
      if(pos.x<0.0) continue;
      float cellPixelSize2=8.0*pixelSize;
      vec2 cuv=(((pos-uResolution*.5-cellPixelSize2*.5)/uResolution))*vec2(aspectRatio,1.0);
      float t=max(uTime-uClickTimes[i],0.0);
      float r=distance(uv,cuv);
      float waveR=speed*t;
      float ring=exp(-pow((r-waveR)/thickness,2.0));
      float atten=exp(-dampT*t)*exp(-dampR*r);
      feed=max(feed,ring*atten*uRippleIntensity);
    }
  }

  float bayer=Bayer8(fragCoord/uPixelSize)-0.5;
  float bw=step(0.5,feed+bayer);

  float h=fract(sin(dot(floor(fragCoord/uPixelSize),vec2(127.1,311.7)))*43758.5453);
  float jitterScale=1.0+(h-0.5)*uPixelJitter;
  float coverage=bw*jitterScale;

  float M;
  if     (uShapeType==SHAPE_CIRCLE)   M=maskCircle(pixelUV,coverage);
  else if(uShapeType==SHAPE_TRIANGLE) M=maskTriangle(pixelUV,pixelId,coverage);
  else if(uShapeType==SHAPE_DIAMOND)  M=maskDiamond(pixelUV,coverage);
  else                                M=coverage;

  if(uEdgeFade>0.0){
    vec2 norm=gl_FragCoord.xy/uResolution;
    float edge=min(min(norm.x,norm.y),min(1.0-norm.x,1.0-norm.y));
    float fade=smoothstep(0.0,uEdgeFade,edge);
    M*=fade;
  }

  vec3 color=uColor;
  vec3 srgbColor=mix(
    color*12.92,
    1.055*pow(color,vec3(1.0/2.4))-0.055,
    step(0.0031308,color)
  );
  fragColor=vec4(srgbColor,M);
}
`;

function getDevicePixelRatioCap() {
  const isCoarse = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const cores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  const mem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
  return isCoarse || cores || mem ? 1.5 : 2;
}

export function PixelBlastBg({ id = 'hero-bg', reducedMotion = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return undefined;

    const canvas = document.createElement('canvas');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.domElement.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getDevicePixelRatioCap()));
    renderer.setClearAlpha(0);
    el.appendChild(renderer.domElement);

    const pixelSize = 3;
    const speed = 0.38;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uResolution: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#CEF79F') },
      uClickPos: { value: Array.from({ length: 10 }, () => new THREE.Vector2(-1, -1)) },
      uClickTimes: { value: new Float32Array(10) },
      uShapeType: { value: 1 }, // circle
      uPixelSize: { value: pixelSize * renderer.getPixelRatio() },
      uScale: { value: 2.5 },
      uDensity: { value: 0.88 },
      uPixelJitter: { value: 0.4 },
      uEnableRipples: { value: 1 },
      uRippleSpeed: { value: 0.28 },
      uRippleThickness: { value: 0.09 },
      uRippleIntensity: { value: 1.2 },
      uEdgeFade: { value: 0.3 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      glslVersion: THREE.GLSL3,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(renderer.domElement.width, renderer.domElement.height);
      uniforms.uPixelSize.value = pixelSize * renderer.getPixelRatio();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let clickIndex = 0;
    const heroSection = el.closest('section') || el;
    const onPointerDown = (e) => {
      if (e.target.closest?.('a, button')) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const sx = renderer.domElement.width / rect.width;
      const sy = renderer.domElement.height / rect.height;
      const x = (e.clientX - rect.left) * sx;
      const y = (rect.height - (e.clientY - rect.top)) * sy;
      uniforms.uClickPos.value[clickIndex].set(x, y);
      uniforms.uClickTimes.value[clickIndex] = uniforms.uTime.value;
      clickIndex = (clickIndex + 1) % 10;
    };
    heroSection.addEventListener('pointerdown', onPointerDown, { passive: true });

    const clock = new THREE.Clock();
    const timeOffset = 1000 * Math.random();
    let rafId = 0;
    let running = true;
    let isVisible = true;

    const tick = () => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      uniforms.uTime.value = timeOffset + clock.getElapsedTime() * speed;
      renderer.render(scene, camera);
    };

    const pause = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };
    const resume = () => {
      if (!running) {
        running = true;
        tick();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) resume();
        else pause();
      },
      { rootMargin: '200px' }
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) pause();
      else if (isVisible) resume();
    };
    document.addEventListener('visibilitychange', onVisibility);

    tick();

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      heroSection.removeEventListener('pointerdown', onPointerDown);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return <div id={id} ref={containerRef} />;
}
