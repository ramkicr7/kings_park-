import { Phone, MessageCircle, GraduationCap } from "lucide-react";

const admissionsWhatsAppUrl =
  "https://wa.me/917989086003?text=" +
  encodeURIComponent(
    "Hello, I would like to enquire about admissions at King's Park Nursery and Primary School.",
  );

export function MobileActionBar({ mode = "default" }: { mode?: "default" | "admissions" }) {
  if (mode === "admissions") {
    return (
      <nav className="mobile-action-bar mobile-action-bar-support" aria-label="Admission support">
        <a href="tel:+918270661421">
          <Phone size={20} />
          <span><strong>Call Support</strong><small>+91 8270661421</small></span>
        </a>
        <a href={admissionsWhatsAppUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={20} />
          <span><strong>WhatsApp Support</strong><small>+91 7989086003</small></span>
        </a>
      </nav>
    );
  }

  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a href="tel:+918270661421"><Phone size={18} /><span>Call</span></a>
      <a href="https://wa.me/917989086003?text=Hello%20King's%20Park%20School%2C%20I%20would%20like%20to%20know%20more%20about%20admissions%20for%20my%20child.%20Kindly%20share%20the%20details." target="_blank" rel="noreferrer"><MessageCircle size={18} /><span>WhatsApp</span></a>
      <a href="/admissions"><GraduationCap size={18} /><span>Admissions</span></a>
    </nav>
  );
}
