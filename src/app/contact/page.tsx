import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import { SchoolContactHero } from "@/components/school-contact-hero";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
export const metadata = {
  title: "Contact our school",
  description:
    "Call, email or plan a visit to King’s Park Nursery and Primary School in Ulaganathapuram.",
};
export default function Page() {
  return (
    <InnerPage hero={<SchoolContactHero page="contact" />}>
      <section
        id="contact-details"
        className="container chapter admission-enquiry-layout"
      >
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
            <a href="mailto:academykingspark@gmail.com">academykingspark@gmail.com</a>
          </p>
          <Link
            className="pill"
            href="https://www.google.com/maps/search/?api=1&query=Kings+Park+Nursery+Primary+School+Ennore+600057"
          >
            Get directions ↗
          </Link>
        </div>
        <AdmissionEnquiryForm contact />
      </section>
    </InnerPage>
  );
}
