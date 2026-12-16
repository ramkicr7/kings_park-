import { SchoolFigures } from "./about/school-figures";
import { Exhibit } from "@/components/exhibit";
import Link from "next/link";
import { SchoolStory } from "@/components/school-story";
import { Suspense } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Palette,
  GraduationCap,
  School,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeHero } from "@/components/home-hero";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { Programmes } from "@/components/programmes";
import { Film, PageMain } from "@/components/motion";
import {
  ActivityGallerySection,
  ActivityGalleryFallback,
} from "@/components/activity-gallery-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <PageMain className="day">
        <HomeHero />
        <nav className="shortcuts" aria-label="Explore King’s Park">
          <div className="container">
            {(
              [
                [School, "Our school", "/about", "Since 2004"],
                [BookOpen, "Academics", "/academics", "Nursery to Class V"],
                [Palette, "ECA & CCA", "/activities", "Beyond the classroom"],
                [
                  GraduationCap,
                  "Admissions",
                  "/admissions",
                  "Join King’s Park",
                ],
              ] as const
            ).map(([Icon, name, url, info]) => (
              <Link key={url} href={url}>
                <span>
                  <Icon size={28} />
                </span>
                <div>
                  {name}
                  <small>{info}</small>
                </div>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </nav>
        <SchoolStory>
          <p>
            In 2004, Loganayagi and Sugumar opened King’s Park for families in
            Ulaganathapuram. Today, the school courtyard is a meeting place for
            morning activities, performances and afternoons with friends.
          </p>
          <Link className="pill" href="/about#teachers">
            Meet our teachers <ArrowUpRight />
          </Link>
        </SchoolStory>
        <div className="container pb-12">
          <SchoolFigures />
        </div>
        <div className="programme-band">
          <Programmes />
        </div>
        <Exhibit />
        <Suspense fallback={<ActivityGalleryFallback />}>
          <ActivityGallerySection />
        </Suspense>
        <section className="container chapter duo invitation">
          <div>
            <p className="tag">Admissions</p>
            <h2>Come and say hello</h2>
            <p>
              Wondering which class is right for your child? Speak with the
              school office about admission, documents and a time to visit.
            </p>
            <Link className="pill" href="/admissions">
              Make an enquiry <ArrowUpRight />
            </Link>
          </div>
          <Film
            src="/story.mp4"
            poster="/images/admissions/admission enquiry.jpeg"
          />
        </section>
      </PageMain>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
