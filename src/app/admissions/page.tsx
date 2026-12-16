import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { AdmissionAssistanceOptions } from "@/components/admission-assistance-options";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { InnerPage } from "@/components/inner-page";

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
      title="Begin Your Child's Learning Journey"
      eyebrow="Admissions"
      cover="/images/admissions/our team.jpeg"
      mainClassName="admissions-page"
      mobileActionMode="admissions"
    >
      <AdmissionAssistanceOptions />
      <section
        className="admission-enquiry-section"
        id="admission-enquiry-form"
      >
        <div className="container admission-enquiry-layout">
          <div className="admission-enquiry-intro">
            <p className="section-kicker">Admission Enquiry</p>
            <h2>We’re here to help you get started.</h2>
            <p>
              Share a few details and our school team will get back to you about
              the right learning journey for your child.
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
              <a href="mailto:kpsennore@gmail.com">
                <Mail size={18} />
                <span>
                  <strong>Email</strong>
                  <small>kpsennore@gmail.com</small>
                </span>
              </a>
            </div>
          </div>
          <AdmissionEnquiryForm />
        </div>
      </section>
    </InnerPage>
  );
}
