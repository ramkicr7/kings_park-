import type { ReactNode } from "react";
import { Sunshine } from "./sunshine";
import { Film } from "./motion";

type HeroProps = {
  id?: string;
  label: ReactNode;
  title: ReactNode;
  accent: ReactNode;
  compact?: boolean;
  accessibleTitle?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  media: ReactNode;
};

export function HeroContent({
  id,
  label,
  title,
  accent,
  compact,
  accessibleTitle,
  intro,
  actions,
  media,
}: HeroProps) {
  return (
    <div className="container sunrise">
      <div className="greeting">
        <p className="location">{label}</p>
        <h1
          id={id}
          aria-label={accessibleTitle}
          className={compact ? "compact-title" : undefined}
        >
          <b>{title}</b>{" "}
          <span>
            {accent}
            <svg aria-hidden="true" viewBox="0 0 360 25">
              <path d="M5 20 Q158 -8 354 14 Q157 5 18 24Z" fill="#ffbe25" />
            </svg>
          </span>
        </h1>
        {intro}
        {actions && (
          <div className="flex flex-wrap items-center gap-4">{actions}</div>
        )}
      </div>
      <div className="portrait">
        {media}
        <Sunshine />
        <svg
          className="flight"
          viewBox="0 0 226 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 100C108 157 134 51 84 63S91 145 167 42"
            stroke="#902337"
            strokeWidth="2.5"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />
          <g className="glider">
            <path
              d="M136 29L220 4 187 74 174 46Z"
              fill="#ff857c"
              stroke="#771326"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M174 46L220 4 162 40 164 61Z"
              fill="white"
              stroke="#771326"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">
          <path
            d="M18 36L31 5M39 47L68 23M47 67L73 65"
            stroke="#d92638"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function PageHero(props: HeroProps) {
  return (
    <section className="morning" aria-labelledby={props.id}>
      <HeroContent {...props} />
    </section>
  );
}

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  return <Film featured src={src} poster={`/film-posters/${poster}.jpg`} />;
}
