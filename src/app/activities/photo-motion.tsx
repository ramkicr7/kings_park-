"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

export function PhotoMotion() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  return (
    <button
      className="photo-motion"
      data-paused={paused}
      onClick={() => setPaused(!paused)}
    >
      <Icon size={14} fill="currentColor" aria-hidden="true" />
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}
