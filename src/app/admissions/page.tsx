import { Film } from "@/components/motion";
import { film } from "@/lib/films";
import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { AdmissionAssistanceOptions } from "@/components/admission-assistance-options";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { InnerPage } from "@/components/inner-page";
import { SchoolContactHero } from "@/components/school-contact-hero";

const admissionWhatsAppUrl =
  "https://wa.me/917989086003?text=" +
  encodeURIComponent(
    "Hello, I would like to enquire about admissions at King's Park Nursery and Primary School.",
  );

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Begin your child's learning journey at King's Park Nursery and Primary School in Ennore.",
};

export default function Page() {
  return (
    <InnerPage
      hero={<SchoolContactHero page="admissions" />}
      mainClassName="admissions-page"
      mobileActionMode="admissions"
    >
      <section
        className="admission-enquiry-section"
        id="admission-enquiry-form"
      >
        <div className="container admission-enquiry-layout">
          <div className="admission-film" data-feature>
            <Film featured {...film("admissions")} />
          </div>
          <div data-intro-copy className="admission-enquiry-intro">
            <h2>Plan your child’s admission</h2>
            <p>
              Choose a class and tell us when you would like to start. Ask about
              age eligibility, fees, documents or a campus visit.
            </p>
            <div
              className="admission-contact-links"
              aria-label="School admission contact details"
            >
              <a href="tel:+918270661421">
                <Phone size={18} />
                <span>
                  <strong>Call Support</strong>
                  <small>+91 8270661421</small>
                </span>
              </a>
              <a
                href={admissionWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                <span>
                  <strong>WhatsApp Support</strong>
                  <small>+91 7989086003</small>
                </span>
              </a>
              <a href="mailto:academykingspark@gmail.com">
                <Mail size={18} />
                <span>
                  <strong>Email</strong>
                  <small>academykingspark@gmail.com</small>
                </span>
              </a>
            </div>
          </div>
          <AdmissionEnquiryForm />
        </div>
      </section>
      <AdmissionAssistanceOptions />
    </InnerPage>
  );
}
