import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import { Film } from "@/components/motion";
export const metadata = {
  title: "Teach at King’s Park",
  description:
    "Get in touch about teaching opportunities in Nursery and Classes I to V at King’s Park in Ennore.",
};
export default function Page() {
  return (
    <InnerPage
      title="Teach at King’s Park"
      eyebrow="Careers"
      intro={
        <p>
          Get in touch about teaching opportunities in Nursery and Classes I to
          V at King’s Park in Ennore.
        </p>
      }
    >
      <section className="container chapter duo">
        <Film src="/story.mp4" poster="/images/admissions/our team.jpeg" />
        <div>
          <h2>Introduce yourself</h2>
          <p>
            Email the school office with the age group you teach, your
            qualifications and a short account of your classroom experience.
            Please check for current vacancies before visiting.
          </p>
          <Link
            className="pill"
            href="mailto:kpsennore@gmail.com?subject=Teaching%20enquiry"
          >
            Email the school ↗
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
