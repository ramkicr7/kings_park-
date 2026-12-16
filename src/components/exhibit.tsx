"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, X, View } from "lucide-react";
const images = [
  ["Team games", "all activities/aa11"],
  ["Yoga outdoors", "all activities/aa5"],
  ["Annual dance", "activities/annual dance performance/annual dance 1"],
  ["Paper dolls", "school life/sl 7"],
  ["Graduation", "activities/graduation/graduation 1"],
];
type Viewer = {
  destroy(): void;
  getYaw(): number;
  setYaw(angle: number, duration: number): void;
  on(event: string, handler: () => void): void;
};
declare global {
  interface Window {
    pannellum: { viewer(el: HTMLElement, options: object): Viewer };
  }
}
export function Exhibit() {
  const dialog = useRef<HTMLDialogElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [failed, setFailed] = useState(false);
  function destroy() {
    viewer.current?.destroy();
    viewer.current = null;
  }
  useEffect(() => destroy, []);
  async function enter() {
    setFailed(false);
    dialog.current?.showModal();
    try {
      await import("pannellum");
      if (!dialog.current?.open || !host.current || viewer.current) return;
      viewer.current = window.pannellum.viewer(host.current, {
        type: "cubemap",
        cubeMap: Array.from({ length: 6 }, (_, i) => "/exhibit/" + i + ".webp"),
        autoLoad: true,
        showFullscreenCtrl: false,
        mouseZoom: false,
        hfov: host.current.clientWidth > host.current.clientHeight ? 111 : 84,
        minHfov: 42,
        maxHfov: 120,
      });
      viewer.current.on("error", () => setFailed(true));
      host.current.focus();
    } catch {
      setFailed(true);
    }
  }
  function turn(dir: number) {
    const v = viewer.current;
    if (v)
      v.setYaw(
        90 * (Math.round(v.getYaw() / 90) + dir),
        matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650,
      );
  }
  return (
    <section className="exhibit" aria-label="School photo exhibition">
      <p className="tag">School life</p>
      <h2>Our year in pictures</h2>
      <p>
        Step into a virtual exhibition of school photographs. Drag to look
        around or use the arrows to move between displays.
      </p>
      <div className="ribbon">
        {images.map(([label, file]) => (
          <figure key={file}>
            <Image
              src={"/images/" + file + ".jpeg"}
              width={360}
              height={260}
              alt={label}
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <button className="pill" onClick={enter}>
        <View size={21} /> Enter the 360° gallery
      </button>
      <dialog
        ref={dialog}
        className="tour"
        aria-label="Virtual photo exhibition"
        data-lenis-prevent
        onClose={destroy}
      >
        <header>
          <strong>King’s Park · Photo exhibition</strong>
          <button
            aria-label="Close exhibition"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </header>
        <div className="room" ref={host} tabIndex={0} hidden={failed} />
        {failed ? (
          <p>
            Viewer unavailable.{" "}
            <a className="underline" href="/school-life">
              Browse school photographs
            </a>
          </p>
        ) : (
          <footer>
            <button aria-label="Previous wall" onClick={() => turn(-1)}>
              <ArrowLeft />
            </button>
            Drag to explore
            <button aria-label="Next wall" onClick={() => turn(1)}>
              <ArrowRight />
            </button>
          </footer>
        )}
      </dialog>
    </section>
  );
}
