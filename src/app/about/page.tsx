import { PageHero } from "@/components/hero";
import { film as footage } from "@/lib/films";
import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Navigation, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { TeacherCarousel } from "@/components/teacher-carousel";
import { Film, PageMain } from "@/components/motion";
import { SchoolFigures } from "./school-figures";
import styles from "./about.module.css";
import { VideoShowcase } from "@/components/videos/VideoShowcase";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the founders and teachers of King's Park Nursery and Primary School, serving families in Ennore, Chennai since 2004.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageMain className={styles.about}>
        <PageHero
          label={
            <>
              <MapPin size={17} />
              Ennore, Chennai
            </>
          }
          title="About"
          accent="King's Park"
          media={<Film featured {...footage("classmates")} />}
          intro={
            <p>
              “Education is not just about learning lessons; it is about
              discovering potential, building character and shaping a brighter
              future.”
            </p>
          }
        />

        <section
          className={`container ${styles.school}`}
          aria-labelledby="school-title"
        >
          <div className={styles.schoolOverview}>
            <div className={styles.schoolPhoto}>
              <Image
                src="/images/school%202.jpeg"
                alt="King’s Park pupils colouring worksheets at their classroom desks"
                fill
                sizes="(max-width: 720px) 92vw, (max-width: 1120px) 40vw, 420px"
              />
            </div>
            <div>
              <h2 id="school-title">About Our School</h2>
              <p>
                King&apos;s Park Nursery and Primary School, established in
                2004, is dedicated to providing children with a strong
                foundation for lifelong learning. We believe every child has
                unique abilities, curiosity and potential that deserve to be
                nurtured.
              </p>
              <p>
                Our school provides a welcoming and supportive environment where
                young learners develop academic knowledge, creativity, and
                confidence.
              </p>
            </div>
          </div>
          <SchoolFigures about />
        </section>

        <section
          className={`container ${styles.story}`}
          aria-labelledby="founder"
        >
          <div>
            <p className={styles.kicker}>Know Our Roots</p>
            <h2 id="founder">Our Founder</h2>
            <p>
              Loganayagi founded King&apos;s Park with Sugumar in 2004 in
              Ulaganathapuram, Ennore. They set out to serve local families
              through education, giving children a place to learn where their
              interests and individual needs matter.
            </p>
            <p>
              That purpose still shapes the school day. A child who loves
              stories can practise speaking in a new language. A child who
              learns through movement can explore yoga, silambam or
              Bharatanatyam.
            </p>
          </div>
          <div className={styles.seal}>
            <Image
              src="/images/King%E2%80%99s%20Park%20Gold%20Crest%20Logo.png"
              width={152}
              height={152}
              alt="King's Park school crest"
            />
            <strong>Loganayagi</strong>
            <span>Co-founder · 2004</span>
          </div>
        </section>

        <div className={`container ${styles.values}`}>
          <section aria-labelledby="vision-title">
            <h2 id="vision-title">Our Vision</h2>
            <p>
              Children who are curious about the world, confident in their
              abilities and kind to others.
            </p>
            <Image
              src="/images/our%20vision.jpg"
              alt="A pupil writing beside a globe"
              style={{ objectPosition: "center 30%" }}
              width={1536}
              height={1024}
              sizes="(max-width: 600px) 94vw, (max-width: 1240px) 46vw, 558px"
            />
          </section>
          <section aria-labelledby="mission-title">
            <h2 id="mission-title">Our Mission</h2>
            <p>
              To give every child a firm grounding in reading, writing and
              maths, with time for creativity, friendship and play.
            </p>
            <Image
              src="/images/our%20mission.jpg"
              alt="Pupils raising a trophy together"
              style={{ objectPosition: "center 40%" }}
              width={1536}
              height={1024}
              sizes="(max-width: 600px) 94vw, (max-width: 1240px) 46vw, 558px"
            />
          </section>
        </div>

        <section
          className={styles.team}
          id="teachers"
          aria-labelledby="team-title"
        >
          <div className="container">
            <p className={styles.kicker}>From kindergarten to Class V</p>
            <h2 id="team-title">Meet our teachers</h2>
            <TeacherCarousel />
          </div>
        </section>

        <VideoShowcase
          category="about"
          eyebrow="INSIDE OUR SCHOOL"
          title="A glimpse of King's Park"
          description="Step inside our school and discover the people, experiences and moments that make King's Park special."
          theme="burgundy"
        />

        <section className={`container ${styles.visit}`}>
          <div className={styles.visitInfo}>
            <p className={styles.kicker}>Find us</p>
            <h2>Visit our school in Ennore</h2>
            <div>
              <address>
                <MapPin size={18} />
                8th Street, Ulaganathapuram, Ennore, Chennai &ndash; 600057
              </address>
              <p>Monday to Saturday &middot; 9 am to 4 pm</p>
            </div>
            <div className={styles.visitActions}>
              <a
                className={styles.directions}
                href="https://www.google.com/maps/dir/?api=1&destination=King%27s%20Park%20Nursery%20and%20Primary%20School%2C%208th%20Street%2C%20Ulaganathapuram%2C%20Ennore%2C%20Chennai%20600057&travelmode=driving"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions ↗
              </a>
              <a href="tel:+918270661421">
                <Phone size={17} aria-hidden="true" /> +91 82706 61421
              </a>
            </div>
          </div>
        </section>
      </PageMain>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
