import { PageHero } from "./hero";
import { PageMain } from "./motion";
import Image from "next/image";

import { MobileActionBar } from "./mobile-action-bar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import type { ReactNode } from "react";

export function InnerPage({
  hero,
  title,
  cover,
  eyebrow,
  intro,
  children,
  mainClassName,
  mobileActionMode = "default",
}: {
  children: ReactNode;
  mainClassName?: string;
  mobileActionMode?: "default" | "admissions";
} & (
  | {
      hero: ReactNode;
      title?: never;
      cover?: never;
      eyebrow?: never;
      intro?: never;
    }
  | {
      hero?: never;
      title: string;
      cover?: string;
      eyebrow: string;
      intro?: ReactNode;
    }
)) {
  return (
    <>
      <SiteHeader />

      <PageMain className={mainClassName}>
        {hero ?? (
          <PageHero
            label={eyebrow}
            title={title?.split(" ").slice(0, -1).join(" ")}
            accent={title?.split(" ").at(-1)}
            compact={Boolean(title && title.length > 19)}
            intro={intro}
            media={
              <div className="film">
                <Image
                  src={cover ?? "/film-posters/festival.jpg"}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:800px) 90vw, 48vw"
                />
              </div>
            }
          />
        )}

        {children}
      </PageMain>

      <SiteFooter />
      <MobileActionBar mode={mobileActionMode} />
    </>
  );
}
