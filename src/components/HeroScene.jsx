import { useEffect, useRef } from "react";
import {
  WebGLRenderer, Scene, PerspectiveCamera, IcosahedronGeometry, WireframeGeometry,
  LineSegments, LineBasicMaterial, BufferGeometry, Float32BufferAttribute, Points,
  PointsMaterial, Group, Color,
} from "three";

const cssRgb = (name) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(",").map(Number);
  return v.length === 3 && v.every((n) => !Number.isNaN(n)) ? new Color(v[0] / 255, v[1] / 255, v[2] / 255) : new Color(0x6096ff);
};

/* Lazy-loaded 3D hero: a wireframe polyhedron inside a particle shell that follows the pointer.
   Pauses when off-screen or the tab is hidden; renders one static frame for reduced-motion users. */
export default function HeroScene() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero simply has no 3D layer
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;
    const group = new Group();
    scene.add(group);

    const ico = new IcosahedronGeometry(1.6, 1);
    const wire = new LineSegments(
      new WireframeGeometry(ico),
      new LineBasicMaterial({ color: cssRgb("--lime-rgb"), transparent: true, opacity: 0.85 })
    );
    const inner = new LineSegments(
      new WireframeGeometry(new IcosahedronGeometry(0.8, 0)),
      new LineBasicMaterial({ color: cssRgb("--orange-rgb"), transparent: true, opacity: 0.9 })
    );
    group.add(wire, inner);

    const N = 900, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 2.4 + Math.random() * 1.2, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const pg = new BufferGeometry();
    pg.setAttribute("position", new Float32BufferAttribute(pos, 3));
    const pts = new Points(pg, new PointsMaterial({ color: cssRgb("--bone-rgb"), size: 0.022, transparent: true, opacity: 0.7 }));
    group.add(pts);

    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, visible = true, running = false;
    const frame = () => {
      raf = 0;
      if (!visible || document.hidden) { running = false; return; }
      group.rotation.y += 0.0035;
      group.rotation.x += (mouse.y * 0.5 - group.rotation.x) * 0.04;
      wire.rotation.z += 0.0015;
      inner.rotation.y -= 0.01;
      inner.rotation.x += 0.006;
      pts.rotation.y -= 0.0007;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { threshold: 0 });
    io.observe(el);
    const onVis = () => { if (!document.hidden) start(); };
    document.addEventListener("visibilitychange", onVis);

    const recolor = () => {
      wire.material.color.copy(cssRgb("--lime-rgb"));
      inner.material.color.copy(cssRgb("--orange-rgb"));
      pts.material.color.copy(cssRgb("--bone-rgb"));
      renderer.render(scene, camera);
    };
    window.addEventListener("themechange", recolor);

    renderer.render(scene, camera);
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("themechange", recolor);
      document.removeEventListener("visibilitychange", onVis);
      [wire, inner].forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
      pg.dispose(); pts.material.dispose(); ico.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="v3-scene" aria-hidden="true" />;
}
