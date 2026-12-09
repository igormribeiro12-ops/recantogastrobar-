"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PALETTE = ["#D4AF37", "#F5D77F", "#C87D28", "#FFE3B0", "#E8A63C"].map((c) => new THREE.Color(c));

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSoft;

  void main() {
    vec3 p = position;
    // flutuação lenta + deriva ascendente contínua (como poeira de luz sobre o palco)
    p.x += cos(uTime * aSpeed * 0.6 + aPhase) * 0.35;
    p.y = mod(p.y + uTime * aSpeed * 0.12 + sin(uTime * aSpeed + aPhase) * 0.2 + 7.0, 14.0) - 7.0;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = -mv.z;                       // ~2 (perto) … ~14 (longe)
    float near = 1.0 - smoothstep(2.5, 11.0, depth);
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 + near * 1.6) / depth;

    // perto da câmera = fora de foco: maior, mais suave e mais transparente
    vSoft = mix(0.08, 0.48, near);
    float twinkle = 0.6 + 0.4 * sin(uTime * (0.6 + aSpeed) + aPhase * 6.2831);
    float edgeFade = 1.0 - smoothstep(5.0, 7.0, abs(p.y));
    vAlpha = twinkle * edgeFade * mix(0.95, 0.38, near);
    vColor = aColor;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSoft;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = 1.0 - smoothstep(0.5 - vSoft, 0.5, d);
    // anel sutil típico do bokeh de lente
    float ring = smoothstep(0.34, 0.47, d) * (1.0 - smoothstep(0.47, 0.5, d)) * 0.4 * (1.0 - vSoft * 1.6);
    float a = (disc * 0.62 + max(ring, 0.0)) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * a, a);
  }
`;

function Bokeh({ count, mouse }: { count: number; mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = -8 + Math.random() * 11.5;
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      colors.set([c.r, c.g, c.b], i * 3);
      // maioria são partículas pequenas; algumas poucas viram grandes discos de bokeh
      scales[i] = Math.random() < 0.82 ? 0.25 + Math.random() * 0.6 : 1.4 + Math.random() * 2.2;
      speeds[i] = 0.15 + Math.random() * 0.55;
      phases[i] = Math.random();
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: Math.random() * 100 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.5) },
          uSize: { value: 150 },
        },
      }),
    [],
  );

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame((state, delta) => {
    material.uniforms.uTime.value += Math.min(delta, 0.05);
    // parallax suave da câmera seguindo o mouse
    const cam = state.camera;
    cam.position.x += (mouse.current.x * 0.9 - cam.position.x) * 0.035;
    cam.position.y += (mouse.current.y * 0.55 - cam.position.y) * 0.035;
    cam.lookAt(0, 0, -2);
    if (group.current) group.current.rotation.z += delta * 0.006;
  });

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} />
    </group>
  );
}

/**
 * Canvas de partículas douradas (bokeh quente de palco). Pausa automaticamente
 * quando o hero sai da tela ou a aba fica oculta, para não gastar GPU.
 */
export default function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [config] = useState(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { count: mobile ? 110 : 240, reduce };
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting && !document.hidden));
    if (wrap.current) io.observe(wrap.current);
    const onVis = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 60, near: 0.1, far: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={config.reduce ? "demand" : active ? "always" : "never"}
        style={{ pointerEvents: "none" }}
      >
        <Bokeh count={config.count} mouse={mouse} />
      </Canvas>
    </div>
  );
}
