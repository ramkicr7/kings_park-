"use client";
import { useEffect, useRef } from "react";
import { Sun } from "lucide-react";

export function Sunshine() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.WebGL2RenderingContext
    )
      return;
    let disposed = false;
    let cleanup = () => {};
    void import("three")
      .then((T) => {
        if (disposed) return;
        const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(280, 280, false);
        const scene = new T.Scene(),
          camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 20);
        camera.position.z = 6;
        const sun = new T.Group();
        scene.add(sun, new T.HemisphereLight(0xffffff, 0xffbd8a, 2.2));
        const light = new T.DirectionalLight(0xffffff, 2.2);
        light.position.set(-3, 5, 4);
        scene.add(light);
        const gold = new T.MeshStandardMaterial({ color: 0xffb409 }),
          ink = new T.MeshBasicMaterial({ color: 0x50101d });
        const orb = new T.SphereGeometry(1, 40, 30);
        const add = (
          x: number,
          y: number,
          z: number,
          w: number,
          h: number,
          d: number,
          mat: import("three").Material = gold,
        ) => {
          const mesh = new T.Mesh(orb, mat);
          mesh.position.set(x, y, z);
          mesh.scale.set(w, h, d);
          sun.add(mesh);
          return mesh;
        };
        add(0, 0, 0, 1.16, 1.16, 0.7);
        for (let i = 0; i < 12; i++) {
          const angle = (i * Math.PI) / 6;
          add(
            1.56 * Math.cos(angle),
            1.56 * Math.sin(angle),
            0,
            0.3,
            0.11,
            0.12,
          ).rotation.z = angle;
        }
        for (const x of [-0.37, 0.37])
          add(x, 0.15, 0.67, 0.077, 0.16, 0.06, ink);
        const smile = new T.TorusGeometry(0.35, 0.045, 10, 32, 2.4);
        const mouth = new T.Mesh(smile, ink);
        mouth.position.z = 0.68;
        mouth.rotation.z = Math.PI * 1.5 - 1.2;
        sun.add(mouth);
        const draw = () => renderer.render(scene, camera);
        sun.rotation.z = -0.2;
        draw();
        el.append(renderer.domElement);
        const move = (e: PointerEvent) => {
          sun.rotation.y = (e.clientX / innerWidth - 0.5) * 0.85;
          sun.rotation.x = (e.clientY / innerHeight - 0.5) * 0.7;
          draw();
        };
        window.addEventListener("pointermove", move);
        cleanup = () => {
          window.removeEventListener("pointermove", move);
          renderer.domElement.remove();
          orb.dispose();
          smile.dispose();
          gold.dispose();
          ink.dispose();
          renderer.dispose();
        };
      })
      .catch(() => {});
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div className="sunny" ref={host} aria-hidden="true">
      <Sun />
    </div>
  );
}
