import { PageMain } from "./motion";
import Image from "next/image";

import { MobileActionBar } from "./mobile-action-bar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import type { ReactNode } from "react";

export function InnerPage({
  title,
  cover,
  eyebrow,
  intro,
  children,
  mainClassName,
  mobileActionMode = "default",
}: {
  title: string;
  cover?: string;
  eyebrow: string;
  intro?: ReactNode;
  children: ReactNode;
  mainClassName?: string;
  mobileActionMode?: "default" | "admissions";
}) {
  return (
    <>
      <SiteHeader />

      <PageMain className={mainClassName}>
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

        {children}
      </PageMain>

      <SiteFooter />
      <MobileActionBar mode={mobileActionMode} />
    </>
  );
}
