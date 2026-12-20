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
          <section className="inner-hero">
            <div className={cover ? "container covered" : "container"}>
              <div>
                <p className="section-kicker">{eyebrow}</p>
                <h1>{title}</h1>
                {intro}
              </div>
              {cover && (
                <div className="cover">
                  <Image
                    src={cover}
                    alt=""
                    fill
                    sizes="(max-width:760px) 90vw, 420px"
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {children}
      </PageMain>

      <SiteFooter />
      <MobileActionBar mode={mobileActionMode} />
    </>
  );
}
