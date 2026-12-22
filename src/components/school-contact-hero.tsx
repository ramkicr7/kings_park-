import { ArrowDown, GraduationCap } from "lucide-react";
import { PageHero, HeroVideo } from "./hero";
export function SchoolContactHero({
  page,
}: {
  page: "admissions" | "contact";
}) {
  if (page === "contact") {
    return (
      <PageHero
        label="Ennore, Chennai"
        title="Contact"
        accent="our school"
        media={<HeroVideo src="/vedios/contact-8500476.mp4" poster="school" />}
        intro={
          <p>
            Call, email or plan a visit to King’s Park Nursery and Primary
            School in Ulaganathapuram.
          </p>
        }
      />
    );
  }

  return (
    <PageHero
      id="page-title"
      compact
      label={
        <>
          <GraduationCap size={18} />
          Admissions
        </>
      }
      title="Begin Your Child’s"
      accent="Learning Journey With Us"
      media={
        <HeroVideo src="/vedios/admissions-8926914.mp4" poster="admissions" />
      }
      intro={
        <p>
          From Nursery to Class V, find the right class for your child. Share a
          few details and our school team will guide you through the next steps.
        </p>
      }
      actions={
        <a className="pill" href="#admission-enquiry-form">
          Apply for Admission
          <ArrowDown size={17} aria-hidden="true" />
        </a>
      }
    />
  );
}
