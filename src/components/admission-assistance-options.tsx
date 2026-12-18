"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ClipboardList,
  MessageCircle,
  School,
  Send,
  UsersRound,
} from "lucide-react";

type RequestKind = "school-tour" | "team-meeting";

type RequestDetails = {
  name: string;
  contactNumber: string;
  preferredDate: string;
};

const whatsappNumber = (
  process.env.NEXT_PUBLIC_SCHOOL_WHATSAPP_NUMBER || "917989086003"
).replace(/\D/g, "");

const requestOptions = [
  {
    kind: "school-tour" as const,
    title: "School Tour",
    description:
      "Explore our campus, classrooms and facilities to experience the learning environment at King's Park.",
    image: "/images/admissions/school%20tour.jpeg",
    imageAlt: "King's Park school campus",
    button: "Schedule a Visit",
    Icon: School,
  },
  {
    kind: "team-meeting" as const,
    title: "Meet Our Team",
    description:
      "Connect with our admission team and teachers to discuss your child's educational journey.",
    image: "/images/school%202.jpeg",
    imageAlt: "Teachers meeting to discuss students' learning",
    button: "Book a Meeting",
    Icon: UsersRound,
  },
];

function createRequestWhatsAppUrl(kind: RequestKind, details: RequestDetails) {
  const requestLabel =
    kind === "school-tour" ? "School tour request" : "Meeting request";
  const message = [
    `King's Park Nursery and Primary School — ${requestLabel}`,
    `Name: ${details.name}`,
    `Contact number: ${details.contactNumber}`,
    `Preferred date: ${details.preferredDate}`,
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function AdmissionAssistanceOptions() {
  const [activeRequest, setActiveRequest] = useState<RequestKind | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: RequestKind;
    type: "success" | "error";
    message: string;
    whatsAppUrl: string;
  } | null>(null);

  async function submitRequest(
    event: FormEvent<HTMLFormElement>,
    kind: RequestKind,
  ) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const details = {
      name: String(formData.get("name") ?? "").trim(),
      contactNumber: String(formData.get("contactNumber") ?? "").trim(),
      preferredDate: String(formData.get("preferredDate") ?? "").trim(),
    };
    const whatsAppUrl = createRequestWhatsAppUrl(kind, details);

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/admission-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: kind,
          ...details,
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(
          result.message ||
            "We couldn’t send your request. Please try WhatsApp.",
        );
      }

      setStatus({
        kind,
        type: "success",
        message: result.message || "Your request has been sent to the school.",
        whatsAppUrl,
      });
      form.reset();
    } catch (error) {
      setStatus({
        kind,
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn’t send your request. Please try WhatsApp.",
        whatsAppUrl,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="admission-assistance-section"
      aria-labelledby="admission-assistance-title"
    >
      <div className="container">
        <div className="admission-assistance-heading">
          <p className="section-kicker">Personal Support</p>
          <h2 id="admission-assistance-title">Helpful ways to get started</h2>
        </div>

        <div className="admission-assistance-grid">
          {requestOptions.map(
            ({ kind, title, description, image, imageAlt, button, Icon }) => (
              <article className="admission-assistance-card" key={kind}>
                <Image
                  className="admission-assistance-image"
                  src={image}
                  alt={imageAlt}
                  width={640}
                  height={360}
                  sizes="(max-width: 760px) calc(100vw - 84px), (max-width: 900px) calc(50vw - 58px), (max-width: 1228px) calc(33vw - 56px), 342px"
                />
                <div className="admission-assistance-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <button
                  className="admission-assistance-button"
                  type="button"
                  aria-expanded={activeRequest === kind}
                  onClick={() => {
                    setActiveRequest(activeRequest === kind ? null : kind);
                    setStatus(null);
                  }}
                >
                  {button}
                  <ArrowRight size={16} />
                </button>

                {activeRequest === kind && (
                  <form
                    className="admission-request-form"
                    onSubmit={(event) => void submitRequest(event, kind)}
                  >
                    <label>
                      Your name
                      <input
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={100}
                      />
                    </label>
                    <label>
                      Contact number
                      <input
                        name="contactNumber"
                        type="tel"
                        autoComplete="tel"
                        required
                        minLength={7}
                        maxLength={20}
                      />
                    </label>
                    <label>
                      Preferred {kind === "school-tour" ? "visit" : "meeting"}{" "}
                      date
                      <input name="preferredDate" type="date" required />
                    </label>
                    <label className="admission-honeypot" aria-hidden="true">
                      Leave this field empty
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                    <button
                      className="button button-gold admission-request-submit"
                      type="submit"
                      disabled={submitting}
                    >
                      <Send size={15} />
                      {submitting ? "Sending request…" : "Send Request"}
                    </button>
                  </form>
                )}

                {status?.kind === kind && (
                  <div
                    className={`admission-form-status admission-form-status-${status.type}`}
                    role={status.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                  >
                    <p>{status.message}</p>
                    <a
                      className="button admission-whatsapp"
                      href={status.whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={17} /> Send through WhatsApp
                    </a>
                  </div>
                )}
              </article>
            ),
          )}

          <article className="admission-assistance-card admission-assistance-card-enquiry">
            <Image
              className="admission-assistance-image"
              src="/images/admissions/admission%20enquiry.jpeg"
              alt="A family meeting with the school's admissions team"
              width={640}
              height={360}
              sizes="(max-width: 760px) calc(100vw - 84px), (max-width: 900px) calc(100vw - 48px), (max-width: 1228px) calc(33vw - 56px), 342px"
            />
            <div className="admission-assistance-icon">
              <ClipboardList size={23} strokeWidth={1.7} />
            </div>
            <h3>Admission Enquiry</h3>
            <p>
              Get complete information about admissions, available classes and
              the enrolment process.
            </p>
            <a
              className="admission-assistance-button"
              href="#admission-enquiry-form"
            >
              Enquire Now
              <ArrowRight size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
