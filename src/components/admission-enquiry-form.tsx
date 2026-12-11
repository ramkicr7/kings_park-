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

function createWhatsAppUrl(details: EnquiryDetails) {
  const message = [
    "King's Park School admission enquiry",
    `Applicant name: ${details.applicantName || "Not provided"}`,
    `Parent/guardian name: ${details.parentName || "Not provided"}`,
    `Email: ${details.email || "Not provided"}`,
    `Mobile: ${details.mobile || "Not provided"}`,
    `Class/grade: ${details.grade || "Not provided"}`,
    `Enquiry: ${details.message || "Not provided"}`,
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function AdmissionEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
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
    setWhatsAppUrl(createWhatsAppUrl(details));

    try {
      const response = await fetch("/api/admission-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestType: "admission", ...details, website: formData.get("website") }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We couldn’t send your enquiry. Please try WhatsApp.");
      }

      setStatus({
        type: "success",
        message: result.message || "Your enquiry has been sent to the school.",
      });
      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn’t send your enquiry. Please try WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="admission-form-panel">
      <form className="admission-form" onSubmit={handleSubmit}>
        <div className="admission-form-grid">
          <label>
            Applicant name
            <input name="applicantName" autoComplete="section-child name" required maxLength={100} />
          </label>
          <label>
            Parent/guardian name
            <input name="parentName" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Mobile number
            <input name="mobile" type="tel" autoComplete="tel" maxLength={20} />
          </label>
          <label className="admission-form-wide">
            Class/grade requested
            <select name="grade" defaultValue="" required>
              <option value="" disabled>Select a class</option>
              <option>Nursery</option>
              <option>LKG</option>
              <option>UKG</option>
              <option>Class I</option>
              <option>Class II</option>
              <option>Class III</option>
              <option>Class IV</option>
              <option>Class V</option>
            </select>
          </label>
          <label className="admission-form-wide">
            Enquiry message
            <textarea name="message" rows={5} maxLength={2000} />
          </label>
        </div>

        <label className="admission-honeypot" aria-hidden="true">
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>

        <button className="button button-gold admission-submit" type="submit" disabled={submitting}>
          <Send size={16} />
          {submitting ? "Sending enquiry…" : "Send Enquiry"}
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
            <a className="button admission-whatsapp" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} /> Send these details through WhatsApp
            </a>
          )}
        </div>
      )}
    </div>
  );
}
