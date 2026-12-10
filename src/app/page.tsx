import Link from "next/link";
import Image from "next/image";
import { Activity, Award, BookOpen, HeartHandshake, GraduationCap, ShieldCheck, Users, ArrowRight, CalendarDays, Megaphone } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { ActivityGalleryFallback, ActivityGallerySection } from "@/components/activity-gallery-section";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSlider />
        <section className="announcement" aria-label="Latest announcements">
          <div className="container announcement-inner"><div className="announcement-label"><Megaphone size={18} /> Announcements</div><p><strong>Admissions Enquiries</strong><span>Speak with our school office for the current academic year.</span></p><Link href="/admissions">Enquire Now <ArrowRight size={16} /></Link></div>
        </section>
        <section className="highlights">
          <div className="container highlights-grid">
            <div><Award /><span><strong>Established in 2004</strong><small>More than two decades of educational service</small></span></div>
            <div><GraduationCap /><span><strong>Nursery to Class V</strong><small>A nurturing learning journey</small></span></div>
            <div><BookOpen /><span><strong>Holistic Learning</strong><small>Academics, skills and character</small></span></div>
            <div><Users /><span><strong>Dedicated Teaching</strong><small>Care and attention for every child</small></span></div>
          </div>
        </section>
        <section className="section welcome">
          <div className="container welcome-grid">
            <div className="welcome-photo"><div className="photo-placeholder classroom-photo"><span>School photograph</span><small>Approved image pending</small></div><div className="established"><small>Established</small><strong>2004</strong></div></div>
            <div className="welcome-copy"><p className="section-kicker">Welcome to King&apos;s Park</p><h2>A Legacy of Learning.<br /><em>A Future of Possibilities.</em></h2><p>Established in 2004 by Loganayagi and Sugumar, King&apos;s Park Nursery and Primary School is committed to nurturing young minds through quality education, dedicated teaching and genuine care.</p><p>We believe education extends beyond textbooks. Our approach brings together academic learning, skill development and character building in a safe, comfortable and encouraging environment.</p><p>With more than two decades of experience in education, we strive to understand children&apos;s perspectives, recognise their interests and help them discover their talents.</p><Link className="text-link" href="/about">Read Our Story <ArrowRight size={17} /></Link></div>
          </div>
        </section>
        <section className="section programmes">
          <div className="container">
            <div className="section-heading"><div><p className="section-kicker">Academic Programmes</p><h2>Growing With Confidence</h2></div><Link className="text-link" href="/academics">View Academics <ArrowRight size={17} /></Link></div>
            <div className="programme-grid">
              <article className="programme-card"><div className="programme-image nursery-image"><Image src="/images/Academic%20Programmes/nursery%20education%20.jpeg" alt="Nursery education at King's Park" fill sizes="(max-width: 760px) 42vw, 24vw" /><span>Nursery Education</span></div><div className="programme-body"><span className="programme-number">01</span><h3>Nursery Education</h3><p>Early learning, curiosity, communication, creativity, social development and building confidence.</p><Link href="/academics/nursery">Explore Programme <ArrowRight size={16} /></Link></div></article>
              <article className="programme-card"><div className="programme-image primary-image"><Image src="/images/Academic%20Programmes/primary%20school.jpeg" alt="Primary education at King's Park" fill sizes="(max-width: 760px) 42vw, 24vw" /><span>Classes I to V</span></div><div className="programme-body"><span className="programme-number">02</span><h3>Primary Education — Classes I to V</h3><p>Strong academic foundations, language development, problem-solving, independent thinking and character building.</p><Link href="/academics/primary">Explore Programme <ArrowRight size={16} /></Link></div></article>
            </div>
          </div>
        </section>
        <section className="section why-us">
          <div className="container why-grid">
            <div className="why-heading"><p className="section-kicker">The King&apos;s Park Difference</p><h2>Where Every<br /><em>Child Matters.</em></h2><p>A caring school community where learning feels purposeful and every child is known, supported and encouraged.</p></div>
            <div className="strength-grid">
              {[
                [BookOpen, "Strong academic foundations"],
                [HeartHandshake, "Caring and dedicated teachers"],
                [ShieldCheck, "Safe and supportive learning"],
                [Activity, "Character and value-based education"],
                [CalendarDays, "Learning beyond textbooks"],
                [Award, "More than two decades of educational service"],
              ].map(([Icon, title]) => {
                const StrengthIcon = Icon as typeof BookOpen;
                return <div className="strength" key={String(title)}><StrengthIcon /><h3>{String(title)}</h3></div>;
              })}
            </div>
          </div>
        </section>
        <section className="section activities">
          <div className="container">
            <div className="section-heading"><div><p className="section-kicker">Beyond Academics</p><h2>Discover, Move &amp; Create</h2></div><Link className="text-link" href="/activities">View All Activities <ArrowRight size={17} /></Link></div>
            <div className="activity-grid">
              {[
                { title: "Karate", text: "Discipline, coordination and confidence.", className: "karate", image: "/images/beyond%20academics/karate.jpeg" },
                { title: "Silambam", text: "Traditional martial arts and physical development.", className: "silambam", image: "/images/beyond%20academics/silambam.jpeg" },
                { title: "Yoga", text: "Balance, movement and wellbeing.", className: "yoga", image: "/images/beyond%20academics/yoga.jpeg" },
                { title: "English-Speaking", text: "Communicate with confidence.", className: "english", image: "/images/beyond%20academics/english%20speaking.jpeg" },
                { title: "Hindi Classes", text: "Explore language and expression.", className: "hindi", image: "/images/beyond%20academics/hindi%20class.jpeg" },
              ].map(({ title, text, className, image }) => <article key={title}><div className={`activity-image ${className}-image`}><Image src={image} alt={`${title} activity at King's Park`} fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 20vw" /><span>{title}</span></div><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>
        <Suspense fallback={<ActivityGalleryFallback />}>
          <ActivityGallerySection />
        </Suspense>
        <section className="section memories">
          <div className="container"><div className="section-heading"><div><p className="section-kicker">School Life</p><h2>Little Moments. Lifelong Memories.</h2></div><Link className="text-link" href="/school-life">Explore Gallery <ArrowRight size={17} /></Link></div><div className="gallery-preview">{[
            { name: "Classroom Learning", image: "/images/little%20movements/classroom%20learning%20.jpeg" },
            { name: "Cultural Celebrations", image: "/images/little%20movements/cultural%20celebration%20.jpeg" },
            { name: "Sports & Activities", image: "/images/little%20movements/sports%20activities.jpeg" },
            { name: "Creative Learning", image: "/images/little%20movements/creative%20learning.jpeg" },
          ].map(({ name, image }, i) => <div className={`gallery-item gallery-${i}`} key={name}><Image className="gallery-photo" src={image} alt={name} fill sizes="(max-width: 760px) 100vw, 50vw" /><span>{name}</span></div>)}</div></div>
        </section>
        <section className="admission-banner"><div className="container admission-banner-inner"><div><p className="section-kicker">Admissions Enquiries</p><h2>A Strong Beginning for a<br /><em>Brighter Tomorrow.</em></h2><p>Discover a caring learning environment where your child can grow, explore and build a strong foundation for the future.</p></div><div className="banner-actions"><Link className="button button-gold" href="/admissions">Enquire About Admissions</Link><Link className="button button-outline" href="/contact">Contact Our School</Link></div></div></section>
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
