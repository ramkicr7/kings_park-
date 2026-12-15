"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export function AdmissionPopup() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="admission-popup-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <section
        className="admission-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admission-popup-title"
      >
        <button
          className="admission-popup-close"
          type="button"
          aria-label="Close admissions message"
          ref={closeButtonRef}
          onClick={() => setOpen(false)}
        >
          <X size={20} />
        </button>
        <p className="section-kicker">King&apos;s Park Admissions</p>
        <h2 id="admission-popup-title">A bright beginning starts here.</h2>
        <p>
          Enquire about Nursery and Primary admissions. Our school team is
          happy to help you take the next step.
        </p>
        <Link
          className="button button-gold"
          href="/admissions"
          onClick={() => setOpen(false)}
        >
          Enquire now
        </Link>
      </section>
    </div>
  );
}