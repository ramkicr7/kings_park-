import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcademicsReveal } from "@/components/academics-reveal";
import { HomeHero } from "@/components/home-hero";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const experiences = [
  {
    title: "Our Campus",
    detail: "A welcoming place to learn and grow",
    image: "/images/school%201.jpeg",
    href: "/about",
  },
  {
    title: "Academics",
    detail: "Strong foundations for bright futures",
    image: "/images/Academic%20Programmes/nursery%20education%20.jpeg",
    href: "/academics",
  },
  {
    title: "Classroom Learning",
    detail: "Curiosity and confidence grow every day",
    image: "/images/little%20movements/classroom%20learning%20.jpeg",
    href: "/academics",
  },
  {
    title: "School Experiences",
    detail: "Make memories while learning together",
    image: "/images/little%20movements/cultural%20celebration%20.jpeg",
    href: "/school-life",
  },
];

const activities: { title: string; image: string; text?: string }[] = [
  {
    title: "Karate",
    text: "Build discipline, coordination and confidence.",
    image: "/images/beyond%20academics/karate.jpeg",
  },
  {
    title: "Silambam",
    image: "/images/beyond%20academics/silambam.jpeg",
  },
  {
    title: "Yoga",
    text: "Make time for balance, movement and wellbeing.",
    image: "/images/beyond%20academics/yoga.jpeg",
  },
  {
    title: "English Speaking",
    image: "/images/beyond%20academics/english%20speaking.jpeg",
  },
  {
    title: "Hindi Classes",
    image: "/images/beyond%20academics/hindi%20class.jpeg",
  },
  {
    title: "Creative expression",
    text: "Explore ideas through art, culture and performance.",
    image: "/images/little%20movements/creative%20learning.jpeg",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home-page">
        <HomeHero />

        <section className="announcement" aria-label="School announcement">
          <div className="container announcement-inner">
            <div className="announcement-label">Announcement</div>
            <p>
              <strong>Admissions Enquiries</strong>
              <span>Speak with our office about the current academic year.</span>
            </p>
            <Link href="/admissions">
              Enquire now <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="section welcome">
          <div className="container welcome-grid">
            <div className="welcome-photo">
              <div className="welcome-image">
                <Image
                  src="/images/school%202.jpeg"
                  alt="Students learning at King's Park"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <div className="established">
                <small>Established</small>
                <strong>2004</strong>
              </div>
            </div>
            <div className="welcome-copy">
              <p className="section-kicker">Welcome to King&apos;s Park</p>
              <h2>
                Learning with care.
                <br />
                <em>Growing with confidence.</em>
              </h2>
              <p>
                Since 2004, King&apos;s Park Nursery and Primary School has
                helped children build strong foundations through thoughtful
                teaching, meaningful experiences and a caring environment.
              </p>
              <p>
                We encourage every child to explore, develop their interests
                and grow in confidence — in the classroom and beyond.
              </p>
              <Link className="text-link" href="/about">
                Discover our school <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="experience-section" aria-labelledby="experience-title">
          <div className="container experience-heading">
            <div>
              <p className="section-kicker">The King&apos;s Park experience</p>
              <h2 id="experience-title">A school day full of possibility</h2>
            </div>
            <p>Take a closer look at the places and experiences that help children thrive.</p>
          </div>
          <div className="experience-marquee">
            <div className="experience-track">
              {[0, 1].map((group) => (
                <div
                  className="experience-group"
                  key={group}
                  aria-hidden={group === 1}
                >
                  {experiences.map((experience) => (
                    <Link
                      className="experience-card"
                      href={experience.href}
                      key={experience.title}
                      tabIndex={group === 1 ? -1 : undefined}
                    >
                      <Image
                        src={experience.image}
                        alt={group === 1 ? "" : experience.title}
                        fill
                        sizes="(max-width: 760px) 78vw, 340px"
                      />
                      <span className="experience-card-copy">
                        <strong>{experience.title}</strong>
                        <small>{experience.detail}</small>
                      </span>
                      <span className="experience-card-arrow" aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section academics-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Academics</p>
                <h2>Strong beginnings, step by step</h2>
              </div>
              <Link className="text-link" href="/academics">
                View academics <ArrowRight size={17} />
              </Link>
            </div>
            <AcademicsReveal>
              <article className="programme-card">
                <div className="programme-image nursery-image">
                  <Image
                    src="/images/Academic%20Programmes/nursery%20education%20.jpeg"
                    alt="Early years learning at King's Park"
                    fill
                    sizes="(max-width: 760px) 42vw, 24vw"
                  />
                  <span>Nursery</span>
                </div>
                <div className="programme-body">
                  <h3>Nursery</h3>
                  <p>
                    Playful early learning that builds curiosity, communication
                    and confidence.
                  </p>
                </div>
              </article>
              <article className="programme-card">
                <div className="programme-image primary-image">
                  <Image
                    src="/images/Academic%20Programmes/primary%20school.jpeg"
                    alt="Primary school learning at King's Park"
                    fill
                    sizes="(max-width: 760px) 42vw, 24vw"
                  />
                  <span>Classes I to V</span>
                </div>
                <div className="programme-body">
                  <h3>Primary Education</h3>
                  <p>
                    Strong academic foundations, independent thinking and
                    learning that lasts.
                  </p>
                </div>
              </article>
            </AcademicsReveal>
            <Link className="button button-gold academics-mobile-link" href="/academics">
              View academics <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="section activities">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">ECA &amp; CCA</p>
                <h2>More ways to learn and shine</h2>
              </div>
              <Link className="text-link" href="/activities">
                Explore activities <ArrowRight size={17} />
              </Link>
            </div>
            <div
              className="activity-grid home-activities-marquee"
              role="region"
              aria-label="King's Park activities"
            >
              <div className="home-activities-track">
                {[0, 1].map((group) => (
                  <div
                    className="home-activities-group"
                    key={group}
                    aria-hidden={group === 1}
                  >
                    {activities.map(({ title, text, image }) => (
                      <article className="activity-card" key={title}>
                        <div className="activity-image">
                          <Image
                            src={image}
                            alt={group === 1 ? "" : `${title} at King's Park`}
                            fill
                            sizes="(max-width: 760px) 78vw, 30vw"
                          />
                          <h3 className="activity-image-title">{title}</h3>
                        </div>
                        {text && <p>{text}</p>}
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="admission-banner" aria-labelledby="admissions-heading">
          <div className="container admission-banner-inner">
            <div>
              <p className="section-kicker">Admissions &middot; Nursery to Class V</p>
              <h2 id="admissions-heading">Plan a visit to King&apos;s Park</h2>
              <p>Meet our teachers and find the right class for your child.</p>
            </div>
            <Link className="button" href="/admissions">
              Enquire about admissions <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
