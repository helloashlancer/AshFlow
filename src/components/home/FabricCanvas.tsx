"use client";
import { useEffect, useRef } from "react";
import { Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from "three";

/**
 * "Form Study" — a single procedural pleated-silk sheet.
 *  • ~16–65k vertices, one draw call, no textures, no shadows, no post-processing.
 *  • Cursor / touch moves the light and pleat phase (not the geometry count).
 *  • Renders only while on screen, tab visible and not user-paused.
 */
const HEIGHT_FN = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  float height(vec2 p) {
    vec2 q = p - vec2(0.0, 1.9);
    float r = length(q);
    float th = atan(q.x, -q.y);
    float pleat = sin(th * 36.0 + sin(r * 2.2 - uTime * 0.35) * 1.4 + uMouse.x * 1.5);
    float amp = smoothstep(0.6, 3.4, r) * 0.15;
    float wave = sin(r * 1.7 - uTime * 0.5 + th * 3.0) * 0.26 * smoothstep(0.3, 3.5, r);
    float curl = sin(th * 2.0 + uTime * 0.2 + uMouse.y * 1.2) * 0.32 * smoothstep(1.0, 4.0, r);
    return pleat * amp + wave + curl;
  }
`;

const VERT = /* glsl */ `
  ${HEIGHT_FN}
  varying vec3 vWorld;
  void main() {
    vec3 pos = position;
    pos.z = height(pos.xy);
    vWorld = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAG = /* glsl */ `
  ${HEIGHT_FN}
  varying vec3 vWorld;
  void main() {
    vec2 p = vWorld.xy;
    float e = 0.012;
    float z = height(p);
    vec3 N = normalize(vec3(-(height(p + vec2(e, 0.0)) - z) / e, -(height(p + vec2(0.0, e)) - z) / e, 1.0));
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 L = normalize(vec3(uMouse.x * 3.0 - 0.8, uMouse.y * 2.0 + 1.4, 1.6));
    float diff = max(dot(N, L), 0.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 70.0);
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3 base = vec3(0.022, 0.025, 0.034);
    vec3 col = base + diff * vec3(0.085, 0.092, 0.115);
    col += spec * vec3(0.62, 0.70, 0.85);
    col += fres * vec3(0.20, 0.30, 0.52) * (0.35 + 0.9 * diff);

    // fade the sheet into the background so no hard silhouette / discard is needed
    vec2 q = p - vec2(0.0, 1.9);
    float r = length(q);
    float th = atan(q.x, -q.y);
    float edge = 3.15 + 0.22 * sin(th * 7.0 + uTime * 0.3) + 0.12 * sin(th * 17.0);
    float mask = smoothstep(edge, edge - 0.35, r) * smoothstep(1.0, 1.35, r) * smoothstep(1.12, 0.8, abs(th));
    gl_FragColor = vec4(col * mask, 1.0);
  }
`;

export default function FabricCanvas({ paused, onReady, onFail }: { paused: boolean; onReady: () => void; onFail: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const sync = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    sync.current();
  }, [paused]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.innerWidth < 700;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: !small, powerPreference: "default", alpha: false });
    } catch {
      onFail();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.75));
    renderer.setClearColor(0x090909, 1);
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    canvas.setAttribute("aria-hidden", "true");
    el.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 60);
    const segs = small ? 150 : 250;
    const geometry = new PlaneGeometry(9, 6.4, segs, Math.round(segs * 0.72));
    const mouse = new Vector2(0, 0);
    const target = new Vector2(0, 0);
    const material = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { uTime: { value: 0 }, uMouse: { value: mouse } },
      side: 2,
    });
    const mesh = new Mesh(geometry, material);
    mesh.position.y = 0.15;
    mesh.frustumCulled = false;
    scene.add(mesh);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const wantWidth = w < 700 ? 5.6 : 6.6;
      const dist = Math.max(7, wantWidth / 2 / (Math.tan((camera.fov * Math.PI) / 360) * camera.aspect));
      camera.position.set(0, 0.2, Math.min(dist, 22));
      camera.updateProjectionMatrix();
      draw();
    };

    let raf = 0;
    let last = 0;
    let visible = true;
    let running = false;
    const frameGap = coarse ? 1000 / 30 : 1000 / 50;

    function draw() {
      camera.lookAt(mouse.x * 0.35, 0.2 + mouse.y * 0.2, 0);
      renderer.render(scene, camera);
    }
    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (now - last < frameGap) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      material.uniforms.uTime.value += dt;
      mouse.lerp(target, 0.06);
      draw();
    }
    const syncRun = () => {
      const should = visible && !document.hidden && !pausedRef.current;
      if (should && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    sync.current = syncRun;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      if (pausedRef.current) {
        mouse.copy(target);
        draw();
      }
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      onFail();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncRun();
    });
    io.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    el.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("webglcontextlost", onLost);
    document.addEventListener("visibilitychange", syncRun);

    resize();
    syncRun();
    onReady();

    return () => {
      sync.current = () => {};
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
      document.removeEventListener("visibilitychange", syncRun);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className="absolute inset-0" style={{ touchAction: "pan-y" }} />;
}
