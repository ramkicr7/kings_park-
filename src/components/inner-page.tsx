
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MobileActionBar } from "./mobile-action-bar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import type { ReactNode } from "react";

export function InnerPage({
  title,
  eyebrow,
  intro,
  children,
  mainClassName,
  mobileActionMode = "default",
}: {
  title: string;
  eyebrow: string;
  intro?: ReactNode;
  children?: ReactNode;
  mainClassName?: string;
  mobileActionMode?: "default" | "admissions";
}) {
  return (
    <>
      <SiteHeader />

      <main className={mainClassName}>
        <section className="inner-hero">
          <div className="container">
            <p className="section-kicker" style={{ color: "#F5C928" }}>
              {eyebrow}
            </p>
            <h1>{title}</h1>
            {intro}
          </div>
        </section>

        {children ?? (
          <section className="placeholder-page">
            <div>
              <h2>Information Under Preparation</h2>
              <p>
                This page is part of the approved website structure. Its
                content, approved photographs and school information will be
                added before launch.
              </p>
              <Link className="text-link" href="/admissions">
                Admission Enquiries <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
      <MobileActionBar mode={mobileActionMode} />
    </>
  );
}
