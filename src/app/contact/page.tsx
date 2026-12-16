import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import Image from "next/image";
export const metadata = {
  title: "Contact our school",
  description:
    "Call, email or plan a visit to King’s Park Nursery and Primary School in Ulaganathapuram.",
};
export default function Page() {
  return (
    <InnerPage
      title="Contact our school"
      eyebrow="Ennore, Chennai"
      intro={
        <p>
          Call, email or plan a visit to King’s Park Nursery and Primary School
          in Ulaganathapuram.
        </p>
      }
    >
      <section className="container chapter duo">
        <div className="campus">
          <Image
            src="/images/school 1.jpeg"
            alt="School courtyard"
            fill
            sizes="(max-width:800px) 95vw, 560px"
          />
        </div>
        <div>
          <h2>Visit the school office</h2>
          <p>
            8th Street, Ulaganathapuram, Ennore, Chennai 600057. The office is
            open Monday to Saturday, 9 am to 4 pm. Please call ahead to arrange
            a school tour.
          </p>
          <p>
            <a href="tel:+918270661421">+91 8270661421</a>
            <br />
            <a href="mailto:kpsennore@gmail.com">kpsennore@gmail.com</a>
          </p>
          <Link
            className="pill"
            href="https://www.google.com/maps/search/?api=1&query=Kings+Park+Nursery+Primary+School+Ennore+600057"
          >
            Get directions ↗
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
