import { SchoolFigures } from "./about/school-figures";
import Link from "next/link";
import { SchoolStory } from "@/components/school-story";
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
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { PageMain } from "@/components/motion";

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
        <div className="container pb-6">
          <SchoolFigures />
        </div>
        <div className="programme-band">
          <Programmes />
        </div>

        <section className="container chapter duo invitation home-admission">
          <div className="home-admission-copy">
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
          <AdmissionEnquiryForm />
        </section>
        <aside className="teach" id="teaching">
          <div className="container">
            <div>
              <h2>Teach at King&apos;s Park</h2>
              <p>
                Interested in teaching Nursery to Class V? Email your
                qualifications, preferred age group and classroom experience.
                Please check for vacancies before visiting.
              </p>
            </div>
            <a
              className="pill"
              href="mailto:kpsennore@gmail.com?subject=Teaching%20enquiry"
            >
              Email the office <ArrowUpRight />
            </a>
          </div>
        </aside>
      </PageMain>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
