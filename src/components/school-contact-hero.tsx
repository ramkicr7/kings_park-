import { ArrowDown, GraduationCap } from "lucide-react";
import contact from "@/app/contact/contact-hero.module.css";
import styles from "@/app/academics/hero.module.css";

export function SchoolContactHero({
  page,
}: {
  page: "admissions" | "contact";
}) {
  if (page === "contact") {
    return (
      <section className={`inner-hero ${contact.hero}`}>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/vedios/contact-8500476.mp4" type="video/mp4" />
        </video>
        <div className="container">
          <div>
            <p className="section-kicker">Ennore, Chennai</p>
            <h1>Contact our school</h1>
            <p>
              Call, email or plan a visit to King’s Park Nursery and Primary
              School in Ulaganathapuram.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`${styles.hero} ${styles.academics}`}
      aria-labelledby="page-title"
    >
      <video autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/vedios/admissions-8926914.mp4" type="video/mp4" />
      </video>
      <div className={styles.copy}>
        <p className={styles.label}>
          <GraduationCap size={21} aria-hidden="true" />
          Admissions
        </p>
        <h1 id="page-title" className={styles.academicTitle}>
          Begin Your Child’s <span>Learning Journey With Us</span>
        </h1>
        <p className={styles.description}>
          From Nursery to Class V, find the right class for your child. Share a
          few details and our school team will guide you through the next steps.
        </p>
        <div className={styles.actions}>
          <a href="#admission-enquiry-form">
            Apply for Admission
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
