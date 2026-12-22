"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";

type EnquiryDetails = {
  applicantName: string;
  parentName: string;
  email: string;
  mobile: string;
  grade: string;
  message: string;
};

const whatsappNumber = (
  process.env.NEXT_PUBLIC_SCHOOL_WHATSAPP_NUMBER || "917989086003"
).replace(/\D/g, "");

function createWhatsAppUrl(details: EnquiryDetails, contact: boolean) {
  const message = [
    contact ? "King’s Park school enquiry" : "King’s Park admission enquiry",
    `${contact ? "Name" : "Applicant name"}: ${details.applicantName || "Not provided"}`,
    contact
      ? null
      : `Parent/guardian name: ${details.parentName || "Not provided"}`,
    `Email: ${details.email || "Not provided"}`,
    `Mobile: ${details.mobile || "Not provided"}`,
    `${contact ? "Topic" : "Class"}: ${details.grade || "Not provided"}`,
    `Enquiry: ${details.message || "Not provided"}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function AdmissionEnquiryForm({
  contact = false,
  programme,
}: {
  contact?: boolean;
  programme?: "Nursery" | "Primary";
}) {
  const [submitting, setSubmitting] = useState(false);
  const [applicationForm, setApplicationForm] =
    useState<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const details: EnquiryDetails = {
      applicantName: String(formData.get("applicantName") ?? "").trim(),
      parentName: String(formData.get("parentName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      mobile: String(formData.get("mobile") ?? "").trim(),
      grade: String(formData.get("grade") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setSubmitting(true);
    setStatus(null);
    setWhatsAppUrl(null);

    try {
      const response = await fetch("/api/admission-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: programme
            ? "application"
            : contact
              ? "contact"
              : "admission",
          ...details,
          ...(programme && {
            birthDate: formData.get("birthDate"),
            gender: formData.get("gender"),
            previousSchool: formData.get("previousSchool"),
            address: formData.get("address"),
          }),
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(
          result.message ||
            "We couldn’t send your enquiry. Please try WhatsApp.",
        );
      }

      setStatus({
        type: "success",
        message: result.message || "Your enquiry has been sent to the school.",
      });
      form.reset();
    } catch (error) {
      if (!programme) setWhatsAppUrl(createWhatsAppUrl(details, contact));
      setStatus({
        type: "error",
        message:
          programme && error instanceof TypeError
            ? "Unable to connect. Check your connection and try again."
            : error instanceof Error
              ? error.message
              : "We couldn’t send your enquiry. Please try WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="admission-form-panel">
      <h2>
        {programme
          ? "Admission Form"
          : contact
            ? "Send an enquiry"
            : "Child and parent details"}
      </h2>
      <p>All fields are required unless marked optional.</p>
      <form
        ref={programme ? setApplicationForm : undefined}
        method={programme ? "post" : undefined}
        onChange={() => {
          setStatus(null);
          setWhatsAppUrl(null);
        }}
        className="admission-form"
        onSubmit={handleSubmit}
      >
        <div className="admission-form-grid">
          <label>
            {programme
              ? "Student name"
              : contact
                ? "Your name"
                : "Child’s name"}
            <input
              name="applicantName"
              minLength={2}
              autoComplete={contact ? "name" : "section-child name"}
              required
              maxLength={100}
            />
          </label>
          {programme && (
            <>
              <label>
                Date of birth
                <input
                  name="birthDate"
                  type="date"
                  max={
                    applicationForm
                      ? new Date().toISOString().slice(0, 10)
                      : undefined
                  }
                  autoComplete="section-child bday"
                  required
                />
              </label>
              <label>
                Gender
                <select name="gender" defaultValue="" required>
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </label>
            </>
          )}
          {!contact && (
            <label>
              Parent/guardian name
              <input
                name="parentName"
                required
                minLength={2}
                autoComplete="name"
                maxLength={100}
              />
            </label>
          )}
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <label>
            {programme ? "Contact number" : "Mobile number (optional)"}
            <input
              name="mobile"
              required={!!programme}
              type="tel"
              pattern="(?:[+]91[ ]?)?[6-9][0-9]{9}"
              title="Enter a 10-digit Indian mobile number, optionally starting with +91"
              autoComplete="tel"
              maxLength={20}
            />
          </label>
          {programme ? (
            <>
              <label>
                Applying for
                <select name="grade" defaultValue={programme} required>
                  <option>Nursery</option>
                  <option>Primary</option>
                </select>
              </label>
              <label>
                Previous school (optional)
                <input name="previousSchool" maxLength={150} />
              </label>
              <label className="admission-form-wide">
                Address
                <textarea
                  name="address"
                  autoComplete="street-address"
                  rows={3}
                  minLength={5}
                  maxLength={500}
                  required
                />
              </label>
            </>
          ) : (
            <>
              <label className="admission-form-wide">
                {contact ? "Enquiry topic" : "Class requested"}
                <select name="grade" defaultValue="" required>
                  <option value="" disabled>
                    {contact ? "Select a topic" : "Select a class"}
                  </option>
                  {contact ? (
                    [
                      "Admissions",
                      "Campus visit",
                      "Academics",
                      "School office",
                      "Other",
                    ].map((topic) => <option key={topic}>{topic}</option>)
                  ) : (
                    <>
                      <option>Nursery</option>
                      <option>LKG</option>
                      <option>UKG</option>
                      <option>Class I</option>
                      <option>Class II</option>
                      <option>Class III</option>
                      <option>Class IV</option>
                      <option>Class V</option>
                    </>
                  )}
                </select>
              </label>
              <label className="admission-form-wide">
                {contact
                  ? "Your question"
                  : "Questions or preferred start date (optional)"}
                <textarea
                  name="message"
                  required={contact}
                  minLength={contact ? 5 : undefined}
                  rows={3}
                  maxLength={2000}
                />
              </label>
            </>
          )}
        </div>

        <label className="admission-honeypot" aria-hidden="true">
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>

        <button
          className="button button-gold admission-submit"
          type="submit"
          disabled={submitting || (!!programme && !applicationForm)}
        >
          <Send size={16} />
          {programme
            ? submitting
              ? "Submitting…"
              : "Submit application"
            : submitting
              ? "Sending enquiry…"
              : "Send Enquiry"}
        </button>
      </form>

      {status && (
        <div
          className={`admission-form-status admission-form-status-${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          <p>{status.message}</p>
          {whatsAppUrl && (
            <a
              className="button admission-whatsapp"
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> Send these details through WhatsApp
            </a>
          )}
        </div>
      )}
    </div>
  );
}
