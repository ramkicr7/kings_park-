"use client";

import { useState } from "react";

export function PhotoMotion() {
  const [paused, setPaused] = useState(false);
  return (
    <label className="photo-motion" data-paused={paused}>
      <input
        type="checkbox"
        checked={!paused}
        onChange={(event) => setPaused(!event.target.checked)}
      />
      Animate photos
    </label>
  );
}
